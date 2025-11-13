'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import { findHackathonsWithGemini } from '@/lib/recommendation-ai';

const IntelligentHackathonSuggestionsInputSchema = z.object({
  skills: z.array(z.string()).describe('An array of the user\'s skills.'),
  interests: z.array(z.string()).describe('An array of the user\'s interests.'),
  experience: z.string().describe('The user\'s experience level (e.g., beginner, intermediate, advanced).'),
});
export type IntelligentHackathonSuggestionsInput = z.infer<typeof IntelligentHackathonSuggestionsInputSchema>;

const HackathonSuggestionSchema = z.object({
  name: z.string().describe('The name of the suggested hackathon.'),
  description: z.string().describe('A short description of why this hackathon is a good match.'),
  matchScore: z.number().describe('A score indicating how well the hackathon matches (0-1).'),
  url: z.string().describe('The URL of the hackathon.'),
});
export type HackathonSuggestion = z.infer<typeof HackathonSuggestionSchema>;

const IntelligentHackathonSuggestionsOutputSchema = z.array(HackathonSuggestionSchema).describe('An array of hackathon suggestions.');
export type IntelligentHackathonSuggestionsOutput = z.infer<typeof IntelligentHackathonSuggestionsOutputSchema>;

export async function intelligentHackathonSuggestions(input: IntelligentHackathonSuggestionsInput): Promise<IntelligentHackathonSuggestionsOutput> {
  return intelligentHackathonSuggestionsFlow(input);
}

const intelligentHackathonSuggestionsFlow = ai.defineFlow(
  {
    name: 'intelligentHackathonSuggestionsFlow',
    inputSchema: IntelligentHackathonSuggestionsInputSchema,
    outputSchema: IntelligentHackathonSuggestionsOutputSchema,
  },
  async input => {
    const suggestions = await findHackathonsWithGemini(input);
    return suggestions;
  }
);