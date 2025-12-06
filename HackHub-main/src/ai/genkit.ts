import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

console.log('Genkit Init - API Key present:', !!process.env.GOOGLE_GENAI_API_KEY, 'Length:', process.env.GOOGLE_GENAI_API_KEY?.length);

export const ai = genkit({
  plugins: [googleAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY })],
  model: 'googleai/gemini-2.5-flash',
});
