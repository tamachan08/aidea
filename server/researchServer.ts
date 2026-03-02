import type { IncomingMessage, ServerResponse } from 'http';

interface ResearchResult {
    redditTips: string[];
    billboardTrends: string[];
    sunoUpdates: string[];
    fetchedAt: number;
}

let cache: ResearchResult | null = null;
const CACHE_TTL = 5 * 60 * 1000; // 5 minutes

async function fetchRedditSunoTips(): Promise<string[]> {
    try {
        const urls = [
            'https://www.reddit.com/r/SunoAI/search.json?q=flair%3A%22Guide+%2F+Tip%22&sort=top&t=month&limit=15',
            'https://www.reddit.com/r/SunoAI/search.json?q=flair%3A%22Guide+%2F+Tip%22&sort=new&t=week&limit=10',
        ];

        const results: string[] = [];

        for (const url of urls) {
            try {
                const res = await fetch(url, {
                    headers: { 'User-Agent': 'SunoConceptGenerator/1.0' }
                });
                if (!res.ok) continue;
                const json = await res.json() as Record<string, unknown>;
                const data = json as { data?: { children?: Array<{ data?: { title?: string; selftext?: string; stickied?: boolean } }> } };
                const children = data?.data?.children ?? [];
                for (const child of children) {
                    const post = child?.data;
                    if (!post) continue;
                    const title = post.title ?? '';
                    const selftext = (post.selftext ?? '').slice(0, 500);
                    if (title) {
                        results.push(`[${title}] ${selftext}`);
                    }
                }
            } catch (_e) {
                // skip individual URL errors
            }
        }

        // Also fetch hot posts for general community insights
        try {
            const hotRes = await fetch(
                'https://www.reddit.com/r/SunoAI/hot.json?limit=10',
                { headers: { 'User-Agent': 'SunoConceptGenerator/1.0' } }
            );
            if (hotRes.ok) {
                const json = await hotRes.json() as Record<string, unknown>;
                const hotData = json as { data?: { children?: Array<{ data?: { title?: string; selftext?: string; stickied?: boolean } }> } };
                const children = hotData?.data?.children ?? [];
                for (const child of children) {
                    const post = child?.data;
                    if (!post || post.stickied) continue;
                    const title = post.title ?? '';
                    const selftext = (post.selftext ?? '').slice(0, 300);
                    results.push(`[HOT: ${title}] ${selftext}`);
                }
            }
        } catch (_e) {
            // skip
        }

        return results.slice(0, 20);
    } catch (_e) {
        return [];
    }
}

async function fetchBillboardTrends(): Promise<string[]> {
    try {
        const res = await fetch('https://www.billboard.com/charts/hot-100/', {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        if (!res.ok) return [];
        const html = await res.text();

        const songs: string[] = [];
        const titleRegex = /<h3[^>]*id="title-of-a-story"[^>]*>([\s\S]*?)<\/h3>/gi;
        let match;
        while ((match = titleRegex.exec(html)) !== null && songs.length < 30) {
            const title = match[1].trim();
            if (title && title.length > 1 && title.length < 100) {
                songs.push(title);
            }
        }

        // Alternative extraction
        if (songs.length < 5) {
            const altRegex = /class="c-title[^"]*"[^>]*>([\s\S]*?)<\//gi;
            while ((match = altRegex.exec(html)) !== null && songs.length < 30) {
                const title = match[1].trim();
                if (title && title.length > 1 && title.length < 80 && !title.includes('<')) {
                    songs.push(title);
                }
            }
        }

        return songs;
    } catch (_e) {
        return [];
    }
}

async function fetchSunoUpdates(): Promise<string[]> {
    try {
        const res = await fetch('https://suno.com/blog', {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });
        if (!res.ok) return [];
        const html = await res.text();

        const updates: string[] = [];
        const h3Regex = /<h3[^>]*>([\s\S]*?)<\/h3>/gi;
        let match;
        while ((match = h3Regex.exec(html)) !== null && updates.length < 10) {
            const text = match[1].replace(/<[^>]*>/g, '').trim();
            if (text && text.length > 5 && text.length < 200) {
                updates.push(text);
            }
        }

        return updates;
    } catch (_e) {
        return [];
    }
}

export async function doResearch(): Promise<ResearchResult> {
    if (cache && (Date.now() - cache.fetchedAt) < CACHE_TTL) {
        return cache;
    }

    const [redditTips, billboardTrends, sunoUpdates] = await Promise.allSettled([
        fetchRedditSunoTips(),
        fetchBillboardTrends(),
        fetchSunoUpdates()
    ]);

    const result: ResearchResult = {
        redditTips: redditTips.status === 'fulfilled' ? redditTips.value : [],
        billboardTrends: billboardTrends.status === 'fulfilled' ? billboardTrends.value : [],
        sunoUpdates: sunoUpdates.status === 'fulfilled' ? sunoUpdates.value : [],
        fetchedAt: Date.now()
    };

    cache = result;
    return result;
}

export function researchMiddleware() {
    return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url !== '/api/research') {
            return next();
        }

        try {
            const data = await doResearch();
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(data));
        } catch (error) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
                redditTips: [],
                billboardTrends: [],
                sunoUpdates: [],
                fetchedAt: Date.now(),
                error: String(error)
            }));
        }
    };
}
