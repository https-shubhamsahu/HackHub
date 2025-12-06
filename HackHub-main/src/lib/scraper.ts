import * as cheerio from 'cheerio';
import { Competition } from './types';
import { scrapeHackathons } from '@/ai/flows/scrape-hackathons';

// Fallback data in case scraping fails or returns no results
const FALLBACK_MUMBAI_COMPETITIONS: Competition[] = [
    {
        id: 'mumbai-1',
        title: 'Mumbai Hackathon 2025',
        domain: 'Open Innovation',
        deadline: new Date('2025-02-15'),
        registrationLink: 'https://mumbaihackathon.in',
        teamSize: '2-4 Members',
        summary: 'The biggest community-organized hackathon in Mumbai. Build for the city.',
        location: 'Mumbai, India'
    },
    {
        id: 'mumbai-2',
        title: 'VJTI Technovanza Hack',
        domain: 'Tech',
        deadline: new Date('2025-01-20'),
        registrationLink: 'https://technovanza.org',
        teamSize: '3-5 Members',
        summary: 'Annual technical festival of VJTI Mumbai featuring a 24-hour hackathon.',
        location: 'VJTI, Mumbai'
    },
    {
        id: 'mumbai-3',
        title: 'SPIT Hackathon',
        domain: 'Web/App',
        deadline: new Date('2025-03-10'),
        registrationLink: 'https://spit.ac.in',
        teamSize: '2-4 Members',
        summary: 'Solve real-world problems at Sardar Patel Institute of Technology.',
        location: 'Andheri, Mumbai'
    },
    {
        id: 'mumbai-4',
        title: 'Code for Mumbai',
        domain: 'Social Good',
        deadline: new Date('2025-04-05'),
        registrationLink: '#',
        teamSize: '1-4 Members',
        summary: 'A civic hackathon focused on improving Mumbai\'s infrastructure and services.',
        location: 'Mumbai (Hybrid)'
    }
];

export async function scrapeMumbaiHackathons(sourceUrl?: string): Promise<Competition[]> {
    console.log(`Starting scrape for hackathons${sourceUrl ? ` from ${sourceUrl}` : ''}...`);

    try {
        if (sourceUrl) {
            // Real scraping using AI
            const response = await fetch(sourceUrl, {
                headers: {
                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
                }
            });

            if (!response.ok) {
                throw new Error(`Failed to fetch URL: ${response.statusText}`);
            }

            const html = await response.text();

            // Optional: Clean HTML to reduce tokens (remove scripts, styles)
            const $ = cheerio.load(html);
            $('script').remove();
            $('style').remove();
            const cleanedHtml = $('body').html() || html;

            const aiResults = await scrapeHackathons({
                html: cleanedHtml.substring(0, 100000), // Limit characters to avoid token limits
                url: sourceUrl
            });

            if (aiResults.length === 0) {
                // Return a feedback item if no events found
                return [{
                    id: `scraped-no-results-${Date.now()}`,
                    title: 'No Events Found',
                    domain: 'System',
                    deadline: new Date(),
                    registrationLink: sourceUrl,
                    teamSize: 'N/A',
                    summary: `Successfully fetched ${sourceUrl} but AI could not extract any events. The site might be a Single Page Application (SPA) or have anti-bot protection.`,
                    location: 'N/A'
                }];
            }

            // Map AI results to Competition type
            return aiResults.map((item, index) => ({
                id: `scraped-${Date.now()}-${index}`,
                title: item.title,
                domain: item.domain,
                deadline: new Date(item.deadline),
                registrationLink: item.registrationLink,
                teamSize: item.teamSize,
                summary: item.summary,
                location: item.location
            }));
        }

        // Fallback if no URL provided
        await new Promise(resolve => setTimeout(resolve, 1500));
        return FALLBACK_MUMBAI_COMPETITIONS;

    } catch (error) {
        console.error('Scraping failed:', error);

        if (sourceUrl) {
            throw error; // Re-throw to let the API handle it and return 500
        }

        // Return fallback data only for default view (no URL)
        return FALLBACK_MUMBAI_COMPETITIONS;
    }
}
