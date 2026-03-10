import { NextRequest, NextResponse } from 'next/server';

const SERP_API_KEY = "ad1cf6b08967167518b14b893fb1194e199a20ca25ebb18a95f71b7bdf74d10a";

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;

    // Build the SerpAPI URL
    const params = new URLSearchParams();
    params.set('engine', 'google_flights');
    params.set('api_key', SERP_API_KEY);

    // Forward all search parameters
    searchParams.forEach((value, key) => {
      if (key !== 'api_key') { // Don't allow overriding our API key
        params.set(key, value);
      }
    });

    const url = `https://serpapi.com/search.json?${params.toString()}`;

    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Accept': 'application/json',
      },
    });

    if (!response.ok) {
      const errorText = await response.text();
      return NextResponse.json(
        { error: 'Failed to fetch flights', details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();

    return NextResponse.json(data, {
      headers: {
        'Cache-Control': 'public, s-maxage=3600, stale-while-revalidate=86400',
      },
    });
  } catch (error) {
    console.error('Flight search error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
