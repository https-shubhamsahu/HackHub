'use server';

import type { ScrapedCompetition } from './types';
import * as cheerio from 'cheerio';

const resolvedKey = (process.env.GEMINI_API_KEY || process.env.GOOGLE_GENAI_API_KEY || process.env.GOOGLE_API_KEY || '').trim();

async function generateWithGemini(prompt: string): Promise<string> {
	if (!resolvedKey) {
		throw new Error('GEMINI_API_KEY not found (len=0). Add it to .env.local and restart the server.');
	}
	const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent`;
	const body = {
		contents: [
			{
				parts: [{ text: prompt }],
			},
		],
	};
	const resp = await fetch(url, {
		method: 'POST',
		headers: { 'Content-Type': 'application/json', 'x-goog-api-key': resolvedKey },
		body: JSON.stringify(body),
	});
	if (!resp.ok) {
		const errTxt = await resp.text();
		throw new Error(`Gemini REST error ${resp.status}: ${errTxt}`);
	}
	const data = await resp.json();
	const text = data?.candidates?.[0]?.content?.parts?.[0]?.text ?? '';
	if (!text) throw new Error('Gemini returned empty response');
	return text as string;
}

async function fetchDevfolioHtml(): Promise<string> {
	try {
		const response = await fetch('https://devfolio.co/hackathons', {
			headers: { 
				'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
				'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
				'Accept-Language': 'en-US,en;q=0.5',
				'Accept-Encoding': 'gzip, deflate, br',
				'Connection': 'keep-alive',
				'Upgrade-Insecure-Requests': '1'
			},
			cache: 'no-store'
		});
		if (response.ok) return await response.text();
	} catch (error) {
		console.error('Direct fetch failed:', error);
	}
	
	// Fallback via Jina Reader (server-rendered)
	try {
		const alt = await fetch('https://r.jina.ai/http://devfolio.co/hackathons', { 
			cache: 'no-store',
			headers: { 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36' }
		});
		if (alt.ok) return await alt.text();
	} catch (error) {
		console.error('Jina fallback failed:', error);
	}
	
	throw new Error('Failed to fetch Devfolio page from all sources');
}

function extractHackathonsFromNextData(nextData: any): Partial<ScrapedCompetition>[] {
	const hackathons: Partial<ScrapedCompetition>[] = [];
	
	try {
		function searchForHackathons(obj: any, path = ''): void {
			if (typeof obj === 'object' && obj !== null) {
				if (Array.isArray(obj)) {
					for (const item of obj) {
						if (typeof item === 'object' && item !== null) {
							if (item.title || item.name || item.hackathon_name) {
								const title = item.title || item.name || item.hackathon_name;
								const link = item.url || item.registration_url || item.devfolio_url || item.external_url;
								const deadline = item.registration_ends_at || item.end_date;
								const theme = item.theme || item.tags || item.type;
								const description = item.description || item.about || item.short_description || '';
								const organizer = item.organizer || item.hosted_by || item.organizer_name || '';
								const imageUrl = item.featured_cover_img_v2 || item.featured_cover_img || item.banner || item.image;
								
								if (title) {
									hackathons.push({
										title: title.toString(),
										description: description.toString(),
										domain: theme ? theme.toString() : '',
										deadline: deadline ? new Date(deadline) : undefined,
										registrationLink: link ? (link.startsWith('http') ? link : `https://devfolio.co${link}`) : 'https://devfolio.co/hackathons',
										organizer: organizer.toString(),
										imageUrl: imageUrl,
										sourceUrl: link ? (link.startsWith('http') ? link : `https://devfolio.co${link}`) : 'https://devfolio.co/hackathons',
									});
								}
							}
							searchForHackathons(item, path + '.[]');
						}
					}
				} else {
					for (const [key, value] of Object.entries(obj)) {
						if (key.toLowerCase().includes('hackathon') || 
							key.toLowerCase().includes('competition') ||
							key.toLowerCase().includes('event')) {
							if (typeof value === 'object') {
								searchForHackathons(value, path + '.' + key);
							}
						}
					}
				}
			}
		}
		
		searchForHackathons(nextData);
	} catch (e) {
		console.log('Error extracting from Next.js data:', e.message);
	}
	
	return hackathons;
}

function parseHackathonsWithCheerio(html: string): Partial<ScrapedCompetition>[] {
	const $ = cheerio.load(html);
	const results: Partial<ScrapedCompetition>[] = [];
	
	// First, try to extract from Next.js __NEXT_DATA__
	const nextDataScript = $('#__NEXT_DATA__').html();
	if (nextDataScript) {
		try {
			const nextData = JSON.parse(nextDataScript);
			const nextDataHackathons = extractHackathonsFromNextData(nextData);
			if (nextDataHackathons.length > 0) {
				return nextDataHackathons;
			}
		} catch (e) {
			console.log('Failed to parse Next.js data:', e.message);
		}
	}
	
	// Fallback: Look for hackathon data in script tags
	const scriptTags = $('script').toArray();
	for (const script of scriptTags) {
		const scriptContent = $(script).html();
		if (scriptContent && scriptContent.includes('hackathon')) {
			try {
				// Look for JSON data in script tags
				const jsonMatches = scriptContent.match(/\{[\s\S]*\}/g);
				if (jsonMatches) {
					for (const jsonStr of jsonMatches) {
						try {
							const data = JSON.parse(jsonStr);
							const extracted = extractHackathonsFromNextData(data);
							if (extracted.length > 0) {
								results.push(...extracted);
							}
						} catch {}
					}
				}
			} catch {}
		}
	}
	
	if (results.length > 0) {
		return results;
	}
	
	// Final fallback: Heuristic-based scraping
	const seen = new Set<string>();
	const selectors = [
		'a[href^="/hackathons/"]',
		'a[href*="devfolio.co/hackathons/"]',
		'[data-testid*="hackathon"]',
		'[class*="HackathonCard"]',
		'[class*="hackathon-card"]',
		'[class*="competition-card"]'
	];
	
	for (const selector of selectors) {
		$(selector).each((_, el) => {
			const $el = $(el);
			const href = $el.attr('href');
			if (!href) return;
			
			const link = href.startsWith('http') ? href : `https://devfolio.co${href}`;
			if (seen.has(link)) return;
			
			// Try multiple strategies to find title
			let title = ($el.attr('title') || $el.text() || '').trim();
			if (!title) {
				// Look for title in nearby elements
				title = $el.find('[class*="title"], h3, h2, .title').first().text().trim() ||
						$el.parent().find('[class*="title"], h3, h2').first().text().trim() ||
						$el.closest('[class*="card"], [class*="item"]').find('[class*="title"], h3, h2').first().text().trim();
			}
			if (!title) return;
			
			seen.add(link);
			
			// Try to find additional metadata
			const $container = $el.closest('[class*="card"], [class*="item"], [class*="container"]');
			const description = $container.find('[class*="description"], [class*="about"], p').first().text().trim() || '';
			const deadlineText = $container.find('[class*="date"], [class*="deadline"], time').first().text().trim();
			const organizer = $container.find('[class*="organizer"], [class*="host"]').first().text().trim() || '';
			const imageUrl = $container.find('img').first().attr('src') || undefined;
			
			let deadline: Date | undefined;
			if (deadlineText) {
				// Try to parse various date formats
				const dateMatch = deadlineText.match(/(\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4})|(\d{4}[\/\-]\d{1,2}[\/\-]\d{1,2})/);
				if (dateMatch) {
					deadline = new Date(dateMatch[0]);
				}
			}
			
			results.push({
				title,
				description,
				domain: '',
				deadline,
				registrationLink: link,
				organizer,
				imageUrl,
				sourceUrl: link,
			});
		});
		
		if (results.length > 0) break;
	}
	
	return results;
}

/**
 * Scrape hackathons from Devfolio (HTML first, AI fallback)
 */
export async function scrapeDevfolioHackathons(): Promise<Partial<ScrapedCompetition>[]> {
	try {
		const html = await fetchDevfolioHtml();
		let comps = parseHackathonsWithCheerio(html);
		
		if (comps.length === 0) {
			console.log('No hackathons found with HTML parsing, trying AI fallback...');
			// AI fallback to extract richer fields if HTML parse yields nothing
			const prompt = `You are a web scraping assistant. Extract hackathon/competition information from this Devfolio HTML page. Return JSON array with objects containing: title (required), description, domain, deadline (ISO format), registrationLink (required), teamSize, organizer, prizes[], imageUrl. Only include actual hackathons with valid titles and links. HTML snippet:\n${html.substring(0, 20000)}`;
			
			try {
				const raw = await generateWithGemini(prompt);
				const cleanText = raw.replace(/```json\n?|```/g, '').trim();
				const parsed = JSON.parse(cleanText) as Partial<ScrapedCompetition>[];
				
				// Filter out invalid entries
				comps = parsed.filter(comp => comp.title && comp.registrationLink);
				
				if (comps.length === 0) {
					console.warn('AI extraction returned no valid hackathons');
				}
			} catch (aiError) {
				console.error('AI extraction failed:', aiError);
			}
		}
		
		if (comps.length === 0) {
			console.warn('No hackathons found from any source');
			return [];
		}
		
		// Normalize and enhance the structure
		return comps.map(c => ({
			...c,
			scrapedAt: new Date(),
			approvalStatus: 'pending' as const,
			sourceUrl: c.registrationLink || 'https://devfolio.co/hackathons',
		}));
		
	} catch (error: any) {
		console.error('Devfolio scraping error:', error);
		throw new Error(error?.message || 'Failed to scrape Devfolio hackathons');
	}
}

/**
 * Manually trigger scraping (legacy helper)
 */
export async function triggerManualScrape(): Promise<{ success: boolean; count: number; message: string; }> {
	try {
		const competitions = await scrapeDevfolioHackathons();
		return { success: true, count: competitions.length, message: `Successfully scraped ${competitions.length} competitions from Devfolio` };
	} catch (error: any) {
		return { success: false, count: 0, message: error.message || 'Scraping failed' };
	}
}

export async function scrapeFromMultipleSources(): Promise<Partial<ScrapedCompetition>[]> {
	const allCompetitions: Partial<ScrapedCompetition>[] = [];
	try {
		const devfolioComps = await scrapeDevfolioHackathons();
		allCompetitions.push(...devfolioComps);
	} catch (error) {
		console.error('Multi-source scraping error:', error);
	}
	return allCompetitions;
}
