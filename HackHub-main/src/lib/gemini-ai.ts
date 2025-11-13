'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const RESOLVED_KEY = (process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
const genAI = new GoogleGenerativeAI(RESOLVED_KEY);

export interface TeammateSearchInput {
  name: string;
  college: string;
  branch: string;
  year: number;
  skills: string[];
  interests: string[];
  role: string;
  motivation: string;
}

export interface TeammateSuggestion {
  userId: string;
  name: string;
  description: string;
  matchScore: number;
  profilePictureUrl: string;
  skills: string[];
}

/**
 * Find teammates using Gemini API with model fallback
 */
export async function findTeammatesWithGemini(
  input: TeammateSearchInput
): Promise<TeammateSuggestion[]> {
  const prompt = `You are an AI assistant that suggests potential teammates for hackathons.

Analyze this user profile and suggest 3 potential teammates:

User Profile:
- Name: ${input.name}
- College: ${input.college}
- Branch: ${input.branch}
- Year: ${input.year}
- Skills: ${input.skills.join(', ')}
- Interests: ${input.interests.join(', ')}
- Role: ${input.role}
- Motivation: ${input.motivation}

Generate 3 diverse teammate suggestions with:
1. Complementary skills (not identical)
2. Similar interests
3. Compatible roles (e.g., coder + designer)
4. Match score (0.0 to 1.0)

Return ONLY valid JSON (no markdown, no extra text):
[
  {
    "userId": "user_unique_id",
    "name": "Full Name",
    "description": "Why they're a good match (1-2 sentences)",
    "matchScore": 0.85,
    "profilePictureUrl": "https://api.dicebear.com/7.x/avataaars/svg?seed=user_unique_id",
    "skills": ["skill1", "skill2", "skill3"]
  }
]`;

  if (!RESOLVED_KEY) {
    throw new Error('GEMINI_API_KEY not found for server (len=0). Add it to .env.local and restart the server.');
  }

  const tryModels = ['gemini-2.5-flash', 'gemini-1.5-flash'];
  let lastErr: unknown = null;

  for (const modelId of tryModels) {
    try {
      const model = genAI.getGenerativeModel({ model: modelId });
      const result = await model.generateContent(prompt);
      const text = result.response.text();
      const cleanText = text.replace(/```json\n?|```/g, '').trim();
      const suggestions: TeammateSuggestion[] = JSON.parse(cleanText);
      return suggestions;
    } catch (err: any) {
      lastErr = err;
      const msg = String(err?.message || err);
      if (msg.includes('API key') || msg.includes('permission') || msg.includes('expired')) {
        throw new Error(msg + ` (keyLen=${RESOLVED_KEY.length}, startsWith=${RESOLVED_KEY.slice(0,6)})`);
      }
    }
  }

  console.error('Gemini teammate error:', lastErr);
  throw new Error('Failed to generate teammate suggestions. Please try again.');
}
