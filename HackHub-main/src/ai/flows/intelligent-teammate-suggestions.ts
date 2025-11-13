'use server';
/**
 * @fileOverview This file defines a Genkit flow for providing intelligent teammate suggestions based on a user's profile.
 *
 * - intelligentTeammateSuggestions - A function that returns teammate suggestions based on user profile data.
 * - IntelligentTeammateSuggestionsInput - The input type for the intelligentTeammateSuggestions function, representing a user profile.
 * - TeammateSuggestion - The output type representing a suggested teammate with a match score and description.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IntelligentTeammateSuggestionsInputSchema = z.object({
  name: z.string().describe('The user\'s name.'),
  college: z.string().describe('The user\'s college.'),
  branch: z.string().describe('The user\'s branch of study.'),
  year: z.number().describe('The user\'s year of study.'),
  skills: z.array(z.string()).describe('An array of the user\'s skills.'),
  interests: z.array(z.string()).describe('An array of the user\'s interests.'),
  role: z.string().describe('The user\'s role (e.g., coder, designer, idea).'),
  motivation: z.string().describe('The user\'s motivation (e.g., learning, winning).'),
});
export type IntelligentTeammateSuggestionsInput = z.infer<typeof IntelligentTeammateSuggestionsInputSchema>;

const TeammateSuggestionSchema = z.object({
  userId: z.string().describe('The ID of the suggested teammate.'),
  name: z.string().describe('The name of the suggested teammate.'),
  description: z.string().describe('A short description of why this teammate is a good match.'),
  matchScore: z.number().describe('A score indicating how well the teammate matches (0-1).'),
});
export type TeammateSuggestion = z.infer<typeof TeammateSuggestionSchema>;

const IntelligentTeammateSuggestionsOutputSchema = z.array(TeammateSuggestionSchema).describe('An array of teammate suggestions.');
export type IntelligentTeammateSuggestionsOutput = z.infer<typeof IntelligentTeammateSuggestionsOutputSchema>;

export async function intelligentTeammateSuggestions(input: IntelligentTeammateSuggestionsInput): Promise<IntelligentTeammateSuggestionsOutput> {
  return intelligentTeammateSuggestionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'intelligentTeammateSuggestionsPrompt',
  input: {schema: IntelligentTeammateSuggestionsInputSchema},
  output: {schema: IntelligentTeammateSuggestionsOutputSchema},
  prompt: `You are an AI assistant designed to suggest potential teammates for hackathons based on a user's profile.

  Analyze the following user profile and suggest the top 3 teammates from a database (that does not exist, so create your own).
  Each suggestion should include a short description explaining why they would be a good match and a match score between 0 and 1.

  User Profile:
  Name: {{{name}}}
  College: {{{college}}}
  Branch: {{{branch}}}
  Year: {{{year}}}
  Skills: {{#each skills}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Interests: {{#each interests}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
  Role: {{{role}}}
  Motivation: {{{motivation}}}

  Teammate Suggestions (example format):
  [
    {
      "userId": "unique_user_id_1",
      "name": "Teammate Name 1",
      "description": "Shares similar skills and interests, complementary role.",
      "matchScore": 0.85
    },
   {
      "userId": "unique_user_id_2",
      "name": "Teammate Name 2",
      "description": "Has expertise in areas where the user is lacking.",
      "matchScore": 0.70
    }
  ]
  Important:  The generated userId must be a valid string.
  Your answer: `,
});

const intelligentTeammateSuggestionsFlow = ai.defineFlow(
  {
    name: 'intelligentTeammateSuggestionsFlow',
    inputSchema: IntelligentTeammateSuggestionsInputSchema,
    outputSchema: IntelligentTeammateSuggestionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
