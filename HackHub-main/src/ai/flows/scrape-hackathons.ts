'use server';

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ScrapeHackathonsInputSchema = z.object({
    html: z.string().describe('The raw HTML content of the webpage.'),
    url: z.string().describe('The URL of the webpage.'),
});
export type ScrapeHackathonsInput = z.infer<typeof ScrapeHackathonsInputSchema>;

const ScrapedCompetitionSchema = z.object({
    title: z.string().describe('The name of the hackathon or event.'),
    domain: z.string().describe('The domain or category (e.g., AI, Web, IoT).'),
    deadline: z.string().describe('The registration deadline in ISO 8601 format (YYYY-MM-DD).'),
    registrationLink: z.string().describe('The URL to register for the event.'),
    teamSize: z.string().describe('The allowed team size (e.g., "1-4 Members").'),
    summary: z.string().describe('A brief summary of the event.'),
    location: z.string().optional().describe('The location of the event (e.g., "Mumbai", "Online").'),
});

const ScrapeHackathonsOutputSchema = z.array(ScrapedCompetitionSchema).describe('An array of extracted competitions.');
export type ScrapeHackathonsOutput = z.infer<typeof ScrapeHackathonsOutputSchema>;

export async function scrapeHackathons(input: ScrapeHackathonsInput): Promise<ScrapeHackathonsOutput> {
    return scrapeHackathonsFlow(input);
}

const prompt = ai.definePrompt({
    name: 'scrapeHackathonsPrompt',
    input: { schema: ScrapeHackathonsInputSchema },
    output: { schema: ScrapeHackathonsOutputSchema },
    prompt: `You are an expert web scraper and data extractor.
  
  Analyze the provided HTML content from the URL: {{{url}}}
  Extract details about hackathons, coding competitions, and tech events.
  
  Focus on finding:
  - Event Titles
  - Domains/Categories (infer if not explicit)
  - Deadlines (convert to YYYY-MM-DD format)
  - Registration Links (if relative, prepend the base URL: {{{url}}})
  - Team Sizes
  - Summaries
  - Locations (look for "Mumbai", "Online", etc.)

  If the HTML is minified or messy, do your best to extract structured data.
  If no events are found, return an empty array.
  
  HTML Content:
  {{{html}}}
  `,
});

const scrapeHackathonsFlow = ai.defineFlow(
    {
        name: 'scrapeHackathonsFlow',
        inputSchema: ScrapeHackathonsInputSchema,
        outputSchema: ScrapeHackathonsOutputSchema,
    },
    async input => {
        const { output } = await prompt(input);
        return output!;
    }
);
