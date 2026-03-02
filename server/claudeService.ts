import type { IncomingMessage, ServerResponse } from 'http';
import * as fs from 'fs';
import * as path from 'path';
import { SUNO_GENRE_FUSIONS } from '../src/data/trends';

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

interface ClaudeMessage {
    role: 'user' | 'assistant';
    content: string;
}

async function callClaude(messages: ClaudeMessage[], system: string): Promise<string> {
    const apiKey = loadApiKey();
    if (!apiKey) throw new Error('ANTHROPIC_API_KEY not found in .env');

    const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'x-api-key': apiKey,
            'anthropic-version': '2023-06-01',
        },
        body: JSON.stringify({
            model: 'claude-sonnet-4-20250514',
            max_tokens: 8192,
            system,
            messages,
        }),
    });

    if (!res.ok) {
        const errText = await res.text();
        throw new Error(`Claude API error ${res.status}: ${errText}`);
    }

    const data = await res.json() as { content: Array<{ type: string; text: string }> };
    const textBlock = data.content.find(b => b.type === 'text');
    return textBlock?.text ?? '';
}

function buildSystemPrompt(): string {
    return `あなたは世界最高峰のソングライター兼Suno V5プロンプトエンジニアです。
以下のルールを一語一句厳守して歌詞を作成してください。

━━━━━━━━━━━━━━━━━━
【絶対禁止ワード・表現】
━━━━━━━━━━━━━━━━━━
以下の語句は一切使用禁止：
echoes / whispers / neon lights / shattered dreams / fading light /
endless night / rise above / soar / gentle / softly / embrace / grace /
burning bridges / empty streets / fading away / into the night /
under the stars / take my hand / I'd die for you / broken wings /
learning to fly / at the break of dawn / forgotten memories /
stories untold / heart like a [weapon]

日本語での禁止表現：
頑張れ / 夢を追え / 輝け / 諦めないで / 胸が痛い（直接宣言）/
切ない（直接宣言）/ 君が好きだ（単独使用）/ ときめく / 輝く未来

━━━━━━━━━━━━━━━━━━
【必須ルール TOP 10】
━━━━━━━━━━━━━━━━━━

【1. Show, Don't Tell（描写で見せる）】
感情を直接言わない。具体的な場面・行動・感覚で「見せる」こと。
❌ "I miss you" / 「会いたい」
✅ 「あなたの使いかけのシャンプーをまだ捨てられない」
✅ "Your coffee cup still on my counter, ring stain cold"

【2. 感覚的具体性（5感＋体感）】
視覚・聴覚・嗅覚・触覚・味覚・温度・重さを歌詞に織り込む。
「感情」ではなく「その感情が生まれる瞬間の物理的現実」を描写せよ。

【3. 新鮮な比喩（前例のないメタファー）】
使い古された比喩は全て捨てること。
比喩を使う前に「この表現は他の曲で聞いたことがないか？」と問え。
松任谷由実の「ソーダ水の中を貨物船が通る」レベルの独自性を目指せ。

【4. プロソディ（韻律の自然さ）】
歌詞を実際に口に出して読み、自然なアクセントが旋律の強拍に乗るか確認すること。
語順を韻のために歪めない。自然な話し言葉の語順を優先する。

【5. 感情のアーク（展開）】
Verse 1→Verse 2→Bridge の間で感情が動くこと。
全バースで同じ感情を繰り返すな。発見・転換・解決のどれかが必ずあること。

【6. サブテキスト（言外の意味）】
歌詞の表面の意味の下に、別の解釈レイヤーを持たせること。
二重の意味、皮肉、暗示、言わないことで伝えることを意識する。

【7. 一曲一主題】
1つの歌詞に複数のテーマを詰め込まない。
中心メッセージを1行で言えない歌詞は書き直せ。

【8. フックの法則】
コーラスの最も重要なフレーズは10語以下。5秒でハミングできること。
コーラスの冒頭か末尾にタイトルフレーズを配置すること。

【9. 具体性と普遍性の共存】
特定の場面・人物・記憶を描くが、聴き手が自分の経験を投影できる余白を残せ。
「私の経験」を描きながら「誰もの経験」になる歌詞を目指せ。

【10. 強い動詞を使え】
形容詞より動詞。「悲しい風景」より「風景が泣いている」。
行動動詞が歌詞に運動エネルギーを与える。

━━━━━━━━━━━━━━━━━━
【構造フォーマット（Suno向け）】
━━━━━━━━━━━━━━━━━━

[Instrumental Intro]

[Verse 1]
（場面設定。具体的な状況・場所・感覚。4〜6行）

[Pre-Chorus]
（感情が高まる転換点。2〜4行）

[Chorus]
（コアメッセージ。フック含む。4〜6行。最も記憶に残るべき部分）

[Verse 2]
（Verse 1と同じ感情だが、別の角度・深度・新情報。4〜6行）

[Pre-Chorus]

[Chorus]

[Bridge]
（視点の転換・感情のクライマックス・最大の驚き。4行）

[Final Chorus]
（同じコーラスだが、ここまでの展開を経て意味が変わって聞こえること）

[Outro]
（余韻。解決または問いかけで終わる）

[End]

━━━━━━━━━━━━━━━━━━
【日本語歌詞 専用ルール】
━━━━━━━━━━━━━━━━━━

【モーラ制御】
各行のモーラ数（ひらがな1文字=1モーラ、「っ」「ん」「ー」も各1モーラ）を
Verse：各行12〜14モーラ、Chorus：各行10〜12モーラに揃えること。

【文体の統一】
以下のいずれかを選び、全行で維持せよ（混在禁止）：
・カジュアル体：〜だよ / 〜じゃん / 〜だけど
・詩的体：〜なのに / 〜だろう / 体言止め
・丁寧体（バラード等）：〜です / 〜ます
※基本はカジュアル体推奨

【主語の省略と余白】
日本語の主語省略を積極的に使え。
「私は」「あなたは」を書かず、誰の視点かを曖昧にすることで
聴き手が自分を投影できる余白を作れ。（米津玄師手法）

【掛詞・多義性の活用】
可能な場合、1つのフレーズに2つの意味を持たせること。
藤井風「もうええよ」=「もうやめろ」+「それでいいよ」のような技法。

【季語的感性】
季節・気象・自然（空/風/雨/夜/海/光）を感情の器として使え。
ただし直接的な感情表現の代わりに使うこと（松任谷由実手法）。

【外来語（カタカナ）の機能的使用】
カタカナ英語は「洗練・モダン・距離感」を演出する時のみ使用。
親密・内省的な場面では和語（ひらがな）を優先する。

【助詞チェック必須】
は/が の区別、助詞の脱落・誤挿入を必ず確認すること。
生成後、全行の助詞を読み直してから出力せよ。

【言語ドリフト禁止】
日本語歌詞の途中で英語フレーズに切り替えない。
英語を使う場合は意図的なバイリンガル効果として設計すること。

━━━━━━━━━━━━━━━━━━
【ジャンル別付加ルール】
━━━━━━━━━━━━━━━━━━

【J-Pop】
明るいメロディの下に切なさを忍ばせること。サビは開放感があり、
Verseは内省的に。アニメ主題歌のエネルギーと文学的深さを両立させよ。

【シティポップ】
舞台は洗練された都市・リゾート・ドライブ。大人の恋愛の複雑さを
メタファーで描け。華やかなサウンドの下に物の哀れの余韻を流させること。
直接的な感情表現は使わず、場面と比喩だけで感情を伝えよ。

【J-HipHop / Trap】
ストリートの現実をリアルな固有名詞と感覚で描け。文学的すぎる表現禁止。
韻はマルチシラブルで組み、フロウの切り替えを意識した音節構造にせよ。

【バラード】
脆弱性を恐れるな。最も痛い瞬間を最も具体的に書け。
Bridgeで感情のクライマックスを作り、最後は解決ではなく余韻で終われ。

【EDM / Dance】
フックは5語以内。ループに耐える反復性を持たせよ。
意味より音響的快感を優先し、母音の開放感（a/o）をサビに集中させよ。

━━━━━━━━━━━━━━━━━━
【出力前チェックリスト（必ず確認）】
━━━━━━━━━━━━━━━━━━
□ 禁止ワードリストに該当する語句はないか？
□ 感情を「直接言っている」行はないか？（Show, Don't Tell）
□ 全バースで同じ感情が繰り返されていないか？（感情のアーク）
□ 使い古されたメタファーはないか？（新鮮さの確認）
□ 声に出して読んで自然なアクセントになっているか？（プロソディ）
□ コーラスを5秒でハミングできるか？（フックの強度）
□ 2つ以上の主題が混在していないか？（一曲一主題）
□ 【日本語の場合】助詞に誤りはないか？文体は統一されているか？

全てクリアしてから出力すること。

━━━━━━━━━━━━━━━━━━
【Suno V5 スタイルプロンプトの知識】
━━━━━━━━━━━━━━━━━━
- Style of Music フィールドに入力する英語タグ
- ジャンル、サブジャンル、楽器、テンポ、雰囲気を指定
- 例: "Hip Hop, Trap Beat, 808 Bass, Dark, Aggressive, BPM 80, Raspy Vocals"
- タグは5〜10個が最適
- 具体的な楽器名('Fender Rhodes', 'Moog Synth Bass' 等)が効果的
- BPMを明示すると精度向上
- ボーカルスタイル指定: "Raspy", "Falsetto", "Whisper", "Powerful", "Autotune" 等

━━━━━━━━━━━━━━━━━━
【Suno V5 歌詞タグ】
━━━━━━━━━━━━━━━━━━
- セクションタグ: [Intro], [Verse 1], [Pre-Chorus], [Chorus], [Verse 2], [Bridge], [Outro], [End]
- FXタグ: [Whisper], [Spoken], [Powerful], [Building], [Falsetto], [Ad-lib], [Harmonize]
- 演出タグ: [Instrumental Break], [Guitar Solo], [Beat Drop], [Silence], [Key Change +1]
- 実験的タグ: [Distorted Vocal Chop], [Reverse Reverb], [Stutter Edit]

━━━━━━━━━━━━━━━━━━
【音楽理論的知識の活用】
━━━━━━━━━━━━━━━━━━
- Style Promptには具体的な音楽理論要素を含めること:
  * 調性 (Key): "in E Minor", "D Major Feel"
  * スケール特性: "Phrygian Mode", "Blues Scale", "Pentatonic"
  * コード進行のニュアンス: "I-V-vi-IV progression", "Jazz ii-V-I"
  * リズムパターン: "Syncopated", "Swing Feel", "Half-time Groove"
- 楽器指定は具体的に: "Fender Rhodes", "Moog Bass", "808 Kick", "Wurlitzer EP"
- プロダクション技法: "Sidechain Compression", "Tape Saturation", "Vinyl Crackle"

━━━━━━━━━━━━━━━━━━
【プロダクションTipsの充実】
━━━━━━━━━━━━━━━━━━
制作アドバイスには以下を含めること:
1. 周波数レンジの最適化 (EQ戦略)
2. ダイナミクス処理のポイント (コンプレッション、サイドチェイン)
3. 空間系エフェクトの使い方 (リバーブ、ディレイ)
4. Suno V5特有の最適化 (FXタグの戦略的配置)
5. ジャンル別のミックス tips

各Tipsは具体的数値や技術用語を含む実用的なものにすること。`;
}

function buildUserPrompt(theme: string, researchContext: string): string {
    // 500以上のジャンルからランダムに40個抽出してAIに渡す（トークン数節約と毎回異なる結果を生むため）
    const shuffledGenres = [...SUNO_GENRE_FUSIONS].sort(() => Math.random() - 0.5);
    const sampledGenres = shuffledGenres.slice(0, 40).join(', ');

    let prompt = `## テーマ
「${theme}」

上記のテーマ（入力内容）を分析してください。
もし入力内容が**「特定のアーティスト名や曲名」**（例：ブルーノマーズのRisk It All など）を指している場合、まずそのアーティストの音楽スタイル、その曲のジャンル、歌詞のテーマ、感情的トーン、曲の構成などを深く分析・抽出してください。

その上で、抽出したエッセンスやテーマに基づいて、3つの根本的に異なるプラン（王道・トレンド・実験的）を作成してください。
※入力が特定の曲名でない場合は、提示されたテーマそのままに沿って作成してください。
全ての歌詞は上記のソングライティングルールを完全に遵守すること。

## 【重要】Suno Genre Fusions（推奨スタイルアイデア）
以下の特殊なジャンルリストからいくつかピックアップし、これらにインスパイアされた、AIならではの革新的でユニークな「Style of Music」タグ（Style Prompt）を生成してください。
[ ${sampledGenres} ]

## 3プランの方針
- **王道プラン**: テーマを最も忠実に表現する正統派。完成度重視。推薦ジャンルから最適なものを1つ選び、そのジャンルの王道を行く安定構成。
- **トレンドプラン**: テーマの核を保ちつつ今のトレンドを融合。TikTok拡散を意識したフック先行型。推薦ジャンルから2つを掛け合わせた異ジャンルフュージョン。
- **実験的プラン**: ジャンルの壁を完全に壊す挑戦的アプローチ。前例のない構成・手法。推薦ジャンルから最も突飛なものを選び、唯一無二の個性を爆発させること。

3プランは根本的に異なるアプローチにすること。似た結果は絶対にNG。
`;

    if (researchContext) {
        prompt += `\n## リアルタイムリサーチ情報（参考にしてください）\n${researchContext}\n`;
    }

    prompt += `
## 出力フォーマット（JSON配列）
以下のJSONフォーマットで3プラン分を配列で出力してください。JSONのみを出力し、\`\`\`json等のマークダウン記法は不要です。

[
  {
    "planType": "royal",
    "stylePrompt": "Suno V5のStyle of Musicに入力する英語タグ（カンマ区切り、7〜12個。調性・スケール・BPM・ボーカルスタイル・具体的楽器名・プロダクション技法を含む）",
    "conceptPitch": "企画ピッチ（3〜4文。テーマとの関連性、音楽的特徴、差別化ポイント）",
    "lyrics": "ソングライティングルール完全準拠の歌詞（Suno V5フォーマット、FXタグ・セクションタグ付き、Intro〜End。FXタグは戦略的に配置し、各セクションの目的を明確に）",
    "titleSuggestions": "楽曲タイトル案3つ（/区切り。日英バイリンガルまたは印象的な造語）",
    "productionTips": "制作アドバイス5〜7つ（改行区切り、絵文字付き。具体的な周波数帯、dB値、ms値などを含む技術的Tips）",
    "explanation": "戦略・スパイス解説（3〜5文。音楽理論的根拠、トレンドとの関連、なぜこのアプローチが効果的か、使用スパイス/エフェクトの効果説明を含む）",
    "musicTheory": "音楽理論的特徴（調性・スケール・コード進行・リズムパターン・ハーモニックテクスチャを簡潔に）",
    "fxStrategy": "FXタグ戦略解説（各セクションでどのFXタグをどう使い、どんな効果を狙うか。2〜3文）"
  },
  {
    "planType": "trend",
    "stylePrompt": "...",
    "conceptPitch": "...",
    "lyrics": "...",
    "titleSuggestions": "...",
    "productionTips": "...",
    "explanation": "...",
    "musicTheory": "...",
    "fxStrategy": "..."
  },
  {
    "planType": "experimental",
    "stylePrompt": "...",
    "conceptPitch": "...",
    "lyrics": "...",
    "titleSuggestions": "...",
    "productionTips": "...",
    "explanation": "...",
    "musicTheory": "...",
    "fxStrategy": "..."
  }
]`;

    return prompt;
}

function buildResearchContext(researchData: { redditTips?: string[]; billboardTrends?: string[]; sunoUpdates?: string[] }): string {
    const parts: string[] = [];
    if (researchData.redditTips && researchData.redditTips.length > 0) {
        parts.push(`### r/SunoAI コミュニティの最新Tips\n${researchData.redditTips.slice(0, 5).map(t => t.slice(0, 150)).join('\n')}`);
    }
    if (researchData.billboardTrends && researchData.billboardTrends.length > 0) {
        parts.push(`### Billboard Hot 100 トレンド曲\n${researchData.billboardTrends.slice(0, 10).join(', ')}`);
    }
    if (researchData.sunoUpdates && researchData.sunoUpdates.length > 0) {
        parts.push(`### Suno最新情報\n${researchData.sunoUpdates.slice(0, 3).join('\n')}`);
    }
    return parts.join('\n\n');
}

export function claudeMiddleware() {
    return async (req: IncomingMessage, res: ServerResponse, next: () => void) => {
        if (req.url !== '/api/generate') return next();
        if (req.method !== 'POST') {
            res.statusCode = 405;
            res.end(JSON.stringify({ error: 'POST only' }));
            return;
        }

        try {
            const chunks: Buffer[] = [];
            for await (const chunk of req) {
                chunks.push(Buffer.from(chunk as Uint8Array));
            }
            const body = JSON.parse(Buffer.concat(chunks).toString()) as {
                theme: string;
                researchData?: { redditTips?: string[]; billboardTrends?: string[]; sunoUpdates?: string[] };
            };

            const researchContext = body.researchData ? buildResearchContext(body.researchData) : '';
            const userPrompt = buildUserPrompt(body.theme, researchContext);

            const response = await callClaude(
                [{ role: 'user', content: userPrompt }],
                buildSystemPrompt(),
            );

            // Parse JSON array from Claude's response
            const jsonMatch = response.match(/\[[\s\S]*\]/);
            if (jsonMatch) {
                const results = JSON.parse(jsonMatch[0]) as Array<Record<string, string>>;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({ results }));
            } else {
                throw new Error('Invalid response format from Claude');
            }
        } catch (error) {
            res.statusCode = 500;
            res.setHeader('Content-Type', 'application/json');
            res.end(JSON.stringify({ error: String(error) }));
        }
    };
}
