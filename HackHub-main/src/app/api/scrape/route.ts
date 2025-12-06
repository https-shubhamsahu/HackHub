import { NextRequest, NextResponse } from 'next/server';
import { scrapeMumbaiHackathons } from '@/lib/scraper';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const url = searchParams.get('url') || undefined;

        const competitions = await scrapeMumbaiHackathons(url);
        return NextResponse.json({ success: true, data: competitions });
    } catch (error) {
        console.error('API Error:', error);
        return NextResponse.json(
            { success: false, error: error instanceof Error ? error.message : String(error) },
            { status: 500 }
        );
    }
}
