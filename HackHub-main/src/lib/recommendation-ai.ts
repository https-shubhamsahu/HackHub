'use server';

import { GoogleGenerativeAI } from '@google/generative-ai';

const RESOLVED_KEY = (process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();
const genAI = new GoogleGenerativeAI(RESOLVED_KEY);

export interface HackathonSearchInput {
  skills: string[];
  interests: string[];
  experience: string;
}

export interface HackathonSuggestion {
  name: string;
  description: string;
  matchScore: number;
  url: string;
}

export async function findHackathonsWithGemini(
  input: HackathonSearchInput
): Promise<HackathonSuggestion[]> {
  const prompt = `You are an AI assistant that suggests hackathons to users.

Analyze this user profile and suggest 3 potential hackathons:

User Profile:
- Skills: ${input.skills.join(', ')}
- Interests: ${input.interests.join(', ')}
- Experience: ${input.experience}

Generate 3 diverse hackathon suggestions with:
1. Relevant themes and technologies
2. A good fit for the user's experience level
3. A match score (0.0 to 1.0)

Return ONLY valid JSON (no markdown, no extra text):
[
  {
    "name": "Hackathon Name",
    "description": "Why this hackathon is a good match (1-2 sentences)",
    "matchScore": 0.85,
    "url": "https://example.com/hackathon"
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
      const suggestions: HackathonSuggestion[] = JSON.parse(cleanText);
      return suggestions;
    } catch (err: any) {
      lastErr = err;
      const msg = String(err?.message || err);
      if (msg.includes('API key') || msg.includes('permission') || msg.includes('expired')) {
        throw new Error(msg + ` (keyLen=${RESOLVED_KEY.length}, startsWith=${RESOLVED_KEY.slice(0,6)})`);
      }
    }
  }

  console.error('Gemini hackathon error:', lastErr);
  throw new Error('Failed to generate hackathon suggestions. Please try again.');
}