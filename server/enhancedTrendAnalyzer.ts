import type { IncomingMessage, ServerResponse } from 'http';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Enhanced Trend Analyzer
 * AI-powered trend analysis and theme/image proposal system
 */

interface TrendAnalysis {
    musicTrends: string[];
    lyricsTrends: string[];
    themeProposals: ThemeProposal[];
    imageIdeas: ImageIdea[];
}

interface ThemeProposal {
    theme: string;
    category: string;
    reasoning: string;
    targetAudience: string;
    viralPotential: number; // 1-10
}

interface ImageIdea {
    concept: string;
    visualElements: string[];
    mood: string;
    colorPalette: string;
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

async function callClaudeForAnalysis(
    researchData: {
        redditTips: string[];
        billboardTrends: string[];
        sunoUpdates: string[];
    },
    userKeyword?: string
): Promise<TrendAnalysis> {
    const apiKey = loadApiKey();
    if (!apiKey) {
        return getFallbackAnalysis();
    }

    const systemPrompt = `あなたは音楽トレンドアナリスト兼クリエイティブディレクターです。
リアルタイムデータを下敷きにしつつ、**前回とは異なる新鮮な切り口や、一風変わったニッチな視点**で以下を提供してください：

1. **音楽トレンドの洞察** - 現在のトレンドの本質的な要素を抽出し、少しマニアックで面白い視点を1つは含める
2. **歌詞トレンドの洞察** - 歌詞テーマ、スタイル、言語的特徴の分析
3. **テーマ提案** - ユーザーがSuno等でそのまま使える、具体的かつ意外性のある楽曲テーマ5つ
4. **ビジュアルイメージアイデア** - 楽曲に合う目を引くビジュアルコンセプト3つ

分析は具体的、実用的、そして何よりも創造的であること。ありきたりな提案を避け、意図的にランダム性を持たせてください。`;

    let userPrompt = `## リアルタイムデータ

### Reddit (r/SunoAI) コミュニティの声
${researchData.redditTips.slice(0, 10).join('\n---\n')}

### Billboard Hot 100 現在のチャート
${researchData.billboardTrends.slice(0, 20).join(', ')}

### Suno最新アップデート
${researchData.sunoUpdates.join('\n')}
`;

    if (userKeyword && userKeyword.trim() !== '') {
        userPrompt += `\n## 💡【重要】ユーザーからの指定キーワード💡\n「${userKeyword}」\n\n今回の分析と5つのテーマ提案・ビジュアルアイデアは、この情報を最優先し、上記キーワードに強くインスパイアされた内容（あるいは掛け合わせた内容）を中心に構築してください。\n\n`;
    }

    userPrompt += `## タスク
上記の情報とデータ（キーワードがあればそれも）を分析し、以下のJSON形式で出力してください：

{
  "musicTrends": ["トレンド1の具体的説明", "トレンド2...", ...],
  "lyricsTrends": ["歌詞トレンド1の具体的説明", "歌詞トレンド2...", ...],
  "themeProposals": [
    {
      "theme": "テーマ名（日本語/英語）",
      "category": "カテゴリー（恋愛/社会/内省/エンターテインメント等）",
      "reasoning": "なぜ今このテーマが響くか（データに基づく根拠）",
      "targetAudience": "ターゲット層（Z世代/ミレニアル/グローバル等）",
      "viralPotential": 1-10の数値
    },
    ... (5つ)
  ],
  "imageIdeas": [
    {
      "concept": "ビジュアルコンセプトの概要",
      "visualElements": ["要素1", "要素2", "要素3"],
      "mood": "ムード/雰囲気",
      "colorPalette": "カラーパレット（具体的な色名）"
    },
    ... (3つ)
  ]
}

JSONのみを出力してください。マークダウン記法不要。`;

    try {
        const res = await fetch('https://api.anthropic.com/v1/messages', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'x-api-key': apiKey,
                'anthropic-version': '2023-06-01',
            },
            body: JSON.stringify({
                model: 'claude-sonnet-4-20250514',
                max_tokens: 4096,
                system: systemPrompt,
                messages: [{ role: 'user', content: userPrompt }],
                temperature: 0.85 // ランダム性・多様性を出すため高めに設定
            }),
        });

        if (!res.ok) {
            console.error('Claude API error:', res.status);
            return getFallbackAnalysis();
        }

        const data = await res.json() as { content: Array<{ type: string; text: string }> };
        const textBlock = data.content.find(b => b.type === 'text');
        if (!textBlock) return getFallbackAnalysis();

        const jsonMatch = textBlock.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
            return JSON.parse(jsonMatch[0]) as TrendAnalysis;
        }
    } catch (error) {
        console.error('Enhanced trend analysis error:', error);
    }

    return getFallbackAnalysis();
}

function getFallbackAnalysis(): TrendAnalysis {
    return {
        musicTrends: [
            "AI音楽制作ツールの進化により、プロダクション品質の民主化が進行中",
            "ジャンル横断的フュージョンが主流。特にラテン×R&B、EDM×アコースティックの組み合わせ",
            "TikTok最適化：15秒フックファースト設計が楽曲構成の新基準",
            "ボーカルエフェクトの多様化：ウィスパー、ファルセット、オートチューンの戦略的使用",
        ],
        lyricsTrends: [
            "内省的かつ具体的：抽象的感情表現から、五感を使った描写へのシフト",
            "バイリンガル歌詞の自然な融合（日英ミックス）がグローバルリーチを拡大",
            "ストーリーテリング重視：物語性のある歌詞が動画コンテンツと好相性",
            "ウェルビーイング・セルフケアをテーマにした歌詞がZ世代に共鳴",
        ],
        themeProposals: [
            {
                theme: "深夜の都市 / Midnight City",
                category: "内省・都市",
                reasoning: "孤独と自由が共存する夜の都市は、現代人の内面を映す普遍的テーマ。Lo-fi、R&B、City Popとの相性抜群",
                targetAudience: "20-30代都市生活者、ミレニアル〜Z世代",
                viralPotential: 8,
            },
            {
                theme: "デジタルデトックス / Disconnect to Reconnect",
                category: "社会・ウェルビーイング",
                reasoning: "SNS疲れ、情報過多への反動。自然回帰、アナログ体験への渇望が高まっている",
                targetAudience: "Z世代、デジタルネイティブ",
                viralPotential: 9,
            },
            {
                theme: "レトロフューチャー / Retro Future",
                category: "ノスタルジア・SF",
                reasoning: "80sシンセウェイブの再評価と未来への希望の融合。懐かしさと新しさの両立",
                targetAudience: "グローバル、幅広い年齢層",
                viralPotential: 7,
            },
            {
                theme: "マイクロモーメント / Tiny Beautiful Things",
                category: "日常・感動",
                reasoning: "大きな出来事ではなく、日常の小さな瞬間の美しさへの注目。SNS文化と共鳴",
                targetAudience: "インスタグラム世代、感受性重視層",
                viralPotential: 8,
            },
            {
                theme: "ルーツへの回帰 / Back to Roots",
                category: "アイデンティティ・伝統",
                reasoning: "グローバル化の中での自己アイデンティティ探求。民族音楽×現代サウンドの融合トレンド",
                targetAudience: "多文化背景を持つリスナー、グローバル",
                viralPotential: 7,
            },
        ],
        imageIdeas: [
            {
                concept: "ネオン・ノスタルジア",
                visualElements: ["都市の夜景", "ネオンサイン", "雨に濡れた路面の反射", "孤独な人影"],
                mood: "メランコリックだが美しい、都会的孤独",
                colorPalette: "ネオンブルー、マゼンタ、ディープパープル、ゴールドアクセント",
            },
            {
                concept: "ドリームスケープ",
                visualElements: ["浮遊する物体", "柔らかい光の粒子", "自然と幻想の融合", "パステル色の空"],
                mood: "幻想的、穏やか、内省的",
                colorPalette: "ラベンダー、ミントグリーン、ピーチ、クリーム",
            },
            {
                concept: "アーバン・サンクチュアリ",
                visualElements: ["都市の中の緑地", "屋上庭園", "窓からの朝日", "コーヒーカップ"],
                mood: "静かな希望、新しい始まり",
                colorPalette: "ウォームグレー、テラコッタ、オリーブグリーン、ゴールデンアワーのオレンジ",
            },
        ],
    };
}

export function enhancedTrendMiddleware() {
    return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url !== '/api/enhanced-trends') {
            return next();
        }

        try {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
                chunks.push(Buffer.from(chunk as Uint8Array));
            }
            const body = JSON.parse(Buffer.concat(chunks).toString()) as {
                researchData: {
                    redditTips: string[];
                    billboardTrends: string[];
                    sunoUpdates: string[];
                };
                userKeyword?: string;
            };

            const analysis = await callClaudeForAnalysis(body.researchData, body.userKeyword);
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify(analysis));
        } catch (error) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({
                error: String(error),
                fallback: getFallbackAnalysis(),
            }));
        }
    };
}
