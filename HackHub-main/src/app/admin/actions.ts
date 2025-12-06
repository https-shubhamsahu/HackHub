'use server';

import { getDb } from '@/firebase/server';
import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { Competition } from '@/lib/types';

export async function approveCompetition(competition: Competition) {
    try {
        const db = getDb();
        const competitionsRef = collection(db, 'competitions');

        // Remove the ID if it's a temporary scraped ID, or keep it if we want to use it as a document ID
        // For simplicity, let Firestore generate a new ID, but store the scraped data
        const { id, ...dataToSave } = competition;

        await addDoc(competitionsRef, {
            ...dataToSave,
            createdAt: Timestamp.now(),
            status: 'approved'
        });

        return { success: true };
    } catch (error) {
        console.error('Error approving competition:', error);
        return { success: false, error: String(error) };
    }
}
