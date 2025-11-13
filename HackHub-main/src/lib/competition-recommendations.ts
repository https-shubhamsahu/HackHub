'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';
import { getFirestore, collection, getDocs, query, where, doc, getDoc } from 'firebase/firestore';
import { initializeFirebase } from '@/firebase/index';
import { UserProfile, TSECPost, ScrapedCompetition, CompetitionRecommendation } from './types';

const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const getApp = () => {
  const { firebaseApp } = initializeFirebase();
  return firebaseApp;
};

/**
 * Generate AI-powered competition recommendations for a user
 */
export async function generateRecommendations(userId: string): Promise<CompetitionRecommendation[]> {
  try {
    const app = getApp();
    const db = getFirestore(app);

    // Get user profile
    const userDoc = await getDoc(doc(db, 'users', userId));
    if (!userDoc.exists()) {
      throw new Error('User profile not found');
    }

    const userProfile = userDoc.data() as UserProfile;

    // Get all active competitions
    const competitions: Array<{ id: string; title: string; domain: string; description: string; type: 'tsec' | 'scraped' | 'competition' }> = [];

    // TSEC posts
    const tsecQuery = query(collection(db, 'tsecPosts'), where('status', '==', 'active'));
    const tsecSnapshot = await getDocs(tsecQuery);
    tsecSnapshot.docs.forEach(doc => {
      const data = doc.data();
      competitions.push({
        id: doc.id,
        title: data.title,
        domain: data.domain,
        description: data.description,
        type: 'tsec'
      });
    });

    // Scraped competitions (approved only)
    const scrapedQuery = query(collection(db, 'scrapedCompetitions'), where('approvalStatus', '==', 'approved'));
    const scrapedSnapshot = await getDocs(scrapedQuery);
    scrapedSnapshot.docs.forEach(doc => {
      const data = doc.data();
      competitions.push({
        id: doc.id,
        title: data.title,
        domain: data.domain,
        description: data.description,
        type: 'scraped'
      });
    });

    // Regular competitions
    const competitionsSnapshot = await getDocs(collection(db, 'competitions'));
    competitionsSnapshot.docs.forEach(doc => {
      const data = doc.data();
      competitions.push({
        id: doc.id,
        title: data.title,
        domain: data.domain,
        description: data.summary || '',
        type: 'competition'
      });
    });

    if (competitions.length === 0) {
      return [];
    }

    // Guard: require API key
    if (!GEMINI_API_KEY) {
      console.warn('GEMINI_API_KEY missing; skipping recommendations.');
      return [];
    }
    // Use Gemini to generate recommendations
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-pro' });

    const prompt = `You are an AI assistant that recommends competitions to students based on their profile.

User Profile:
- Skills: ${userProfile.skills.join(', ')}
- Interests: ${userProfile.interests.join(', ')}
- Role: ${userProfile.role}
- Branch: ${userProfile.branch}
- Motivation: ${userProfile.motivation}

Available Competitions (${competitions.length}):
${competitions.map((c, idx) => `${idx + 1}. ${c.title} (${c.domain}): ${c.description.substring(0, 100)}...`).join('\n')}

Analyze the user's profile and recommend the TOP 5 most relevant competitions. For each recommendation:
1. Calculate match score (0-100) based on skills, interests, and domain alignment
2. Provide a brief personalized reason why this competition suits the user

Return ONLY valid JSON array (no markdown):
[
  {
    "competitionId": "competition_id_from_above",
    "matchScore": 85,
    "reason": "This AI/ML competition aligns perfectly with your machine learning skills and interest in data science. It's a great opportunity to apply your Python expertise."
  }
]

Return exactly 5 recommendations, sorted by match score (highest first).`;

    const result = await model.generateContent(prompt);
    const text = result.response.text();

    // Parse JSON response
    const cleanText = text.replace(/```json\\n?|\\n?```/g, '').trim();
    let recommendations: Array<{ competitionId: string; matchScore: number; reason: string }> = [];
    try {
      recommendations = JSON.parse(cleanText);
    } catch (e) {
      console.error('Recommendations JSON parse error. Raw:', cleanText.slice(0, 400));
      return [];
    }

    // Add generated timestamp
    return recommendations.map(rec => ({
      ...rec,
      userId,
      generatedAt: new Date()
    }));

  } catch (error) {
    console.error('Error generating recommendations:', error);
    return [];
  }
}

/**
 * Get personalized recommendations for UI display
 */
export async function getPersonalizedRecommendations(userId: string) {
  try {
    const recommendations = await generateRecommendations(userId);

    // Get competition details
    const app = getApp();
    const db = getFirestore(app);

    const enrichedRecommendations = await Promise.all(
      recommendations.map(async (rec) => {
        // Try to find competition in different collections
        let competition = null;
        
        try {
          const tsecDoc = await getDoc(doc(db, 'tsecPosts', rec.competitionId));
          if (tsecDoc.exists()) {
            competition = { id: tsecDoc.id, ...tsecDoc.data(), type: 'tsec' };
          }
        } catch {}

        if (!competition) {
          try {
            const scrapedDoc = await getDoc(doc(db, 'scrapedCompetitions', rec.competitionId));
            if (scrapedDoc.exists()) {
              competition = { id: scrapedDoc.id, ...scrapedDoc.data(), type: 'scraped' };
            }
          } catch {}
        }

        if (!competition) {
          try {
            const compDoc = await getDoc(doc(db, 'competitions', rec.competitionId));
            if (compDoc.exists()) {
              competition = { id: compDoc.id, ...compDoc.data(), type: 'competition' };
            }
          } catch {}
        }

        return {
          ...rec,
          competition
        };
      })
    );

    return enrichedRecommendations.filter(rec => rec.competition !== null);

  } catch (error) {
    console.error('Error getting recommendations:', error);
    return [];
  }
}
