'use server';

import { findTeammatesWithGemini } from '@/lib/gemini-ai';
import type { TeammateSuggestion, TeammateSearch } from '@/lib/types';
import { z } from 'zod';
import { getFirestore, collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { initializeFirebase } from '@/firebase/index';


const TeammateFinderSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  college: z.string().min(3, { message: 'College is required.' }),
  branch: z.string().min(2, { message: 'Branch is required.' }),
  year: z.coerce.number().min(1).max(5),
  skills: z.array(z.string()).min(1, { message: 'Select at least one skill.' }),
  interests: z.array(z.string()).min(1, { message: 'Select at least one interest.' }),
  role: z.string({ required_error: 'Please select a role.' }),
  motivation: z.string({ required_error: 'Please select your motivation.' }),
});

export type TeammateFinderState = {
  message?: string;
  suggestions?: TeammateSuggestion[];
  errors?: z.ZodIssue[];
};

// This function cannot be a 'use client' one, so we need to initialize firebase admin here
// This is a temporary solution until a proper backend setup is in place.
const getApp = () => {
    const { firebaseApp } = initializeFirebase();
    return firebaseApp;
}

export async function findTeammates(
  prevState: TeammateFinderState,
  formData: FormData
): Promise<TeammateFinderState> {
  // Parse skills and interests from comma-separated string
  const skillsStr = formData.get('skills') as string;
  const interestsStr = formData.get('interests') as string;
  
  const validatedFields = TeammateFinderSchema.safeParse({
    name: formData.get('name'),
    college: formData.get('college'),
    branch: formData.get('branch'),
    year: formData.get('year'),
    skills: skillsStr ? skillsStr.split(',').filter(Boolean) : [],
    interests: interestsStr ? interestsStr.split(',').filter(Boolean) : [],
    role: formData.get('role'),
    motivation: formData.get('motivation'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Please fill out all fields correctly.',
      errors: validatedFields.error.issues,
    };
  }

  const input = validatedFields.data;

  // Save the search query to Firestore
  try {
    const app = getApp();
    const auth = getAuth(app);
    const currentUser = auth.currentUser;
    
    if (currentUser) {
        const db = getFirestore(app);
        const searchCollection = collection(db, 'teammateSearches');
        const newSearch: Omit<TeammateSearch, 'id'> = {
            userId: currentUser.uid,
            searchData: input,
            createdAt: serverTimestamp(),
        }
        await addDoc(searchCollection, newSearch);
    } else {
        console.warn("User not logged in, teammate search not saved.");
    }

  } catch (error) {
      console.error("Error saving teammate search:", error);
      // We don't want to block the user from getting suggestions if saving fails
  }

  try {
    // Use Gemini API directly (your subscription!)
    const suggestions = await findTeammatesWithGemini(input);

    if (suggestions.length === 0) {
      return { message: "We couldn't find any matches right now. Try adjusting your criteria." };
    }

    return { suggestions };
  } catch (error) {
    console.error(error);
    return { message: 'An AI error occurred while finding teammates. Please try again.' };
  }
}
