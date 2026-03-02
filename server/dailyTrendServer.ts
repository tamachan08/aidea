import type { IncomingMessage, ServerResponse } from 'http';
import * as fs from 'fs';
import * as path from 'path';
import { doResearch } from './researchServer';

interface TrendReport {
    title: string;
    content: string;
    lyricsTitle: string;
    lyricsContent: string;
}



function loadApiKey(): string {
    const envPath = path.resolve(process.cwd(), '.env');
    try {
        const content = fs.readFileSync(envPath, 'utf-8');
        const match = content.match(/ANTHROPIC_API_KEY=(.+)/);
        return match ? match[1].trim() : '';
    } catch {
        return '';
    }
}

async function generateDailyReport(researchData: {
    redditTips: string[];
    billboardTrends: string[];
    sunoUpdates: string[];
}): Promise<TrendReport> {
    const apiKey = loadApiKey();
    if (!apiKey) {
        throw new Error('Anthropic API Key is missing. Cannot generate daily trend.');
    }

    const systemPrompt = `あなたはプロの音楽トレンドアナリスト兼クリエイティブディレクターです。
提供される最新の音楽チャート情報やAI音楽ツールのコミュニティ情報を元に、今日の音楽トレンドレポートを作成してください。

以下の4つの値を持つJSONオブジェクトのみを出力してください（マークダウンのコードブロック等は一切不要です）:
{
  "title": "メインのレポートタイトル（例：🔥 今日のトレンド: [特集キーワード]）",
  "content": "音楽シーン全体の最新動向やAI音楽生成での流行り、話題になっているジャンルやアプローチに関する簡潔で魅力的な解説（150〜200文字程度）",
  "lyricsTitle": "歌詞・クリエイティブに関する小見出し（例：📝 注目の作詞アプローチ）",
  "lyricsContent": "今ウケている歌詞のテーマ、表現技法、またはSunoなどで効果的なプロンプトのコツに関する解説（150〜200文字程度）"
}`;

    const userPrompt = `## 今日のリアルタイムデータ

### Reddit (r/SunoAI) コミュニティの声
${researchData.redditTips.slice(0, 5).join('\n---\n')}

### Billboard Hot 100 現在のチャート上位
${researchData.billboardTrends.slice(0, 10).join(', ')}

### Suno最新アップデート
${researchData.sunoUpdates.join('\n')}

上記データを組み合わせて、今日だけのユニークでプロフェッショナルなトレンドレポートをJSON形式で生成してください。`;

    const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 1500,
            system: systemPrompt,
            messages: [{ role: 'user', content: userPrompt }],
            temperature: 0.8 // 少し創造性をもたせる
        }),
    });

    if (!res.ok) {
        const text = await res.text();
        throw new Error(`Claude API error: ${res.status} ${text}`);
    }

    const data = await res.json() as { content: Array<{ type: string; text: string }> };
    const textBlock = data.content.find(b => b.type === 'text');
    if (!textBlock) throw new Error('No text returned from Claude');

    const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON found in response');

    return JSON.parse(jsonMatch[0]) as TrendReport;
}

export function dailyTrendMiddleware() {
    return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url !== '/api/daily-trend') {
            return next();
        }

        if (req.method !== 'GET') {
            res.statusCode = 405;
            res.end(JSON.stringify({ error: 'GET method only' }));
            return;
        }

        try {
            // 1. Fetch live research data
            const researchData = await doResearch();

            // 2. Generate report using Claude
            const report = await generateDailyReport(researchData);

            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(report));
        } catch (error) {
            console.error('Daily Trend generation failed:', error);
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: String(error) }));
        }
    };
}
