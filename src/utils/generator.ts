import type { Genre, GeneratedOutput } from '../types';
import { TOP_GENRES_GLOBAL, TOP_GENRES_JAPAN, SPICES, SUNO_GENRE_FUSIONS } from '../data/trends';

type ConceptType = 'Royal' | 'Trend' | 'Experimental';

// ============================================================
// Theme → Style Detection (auto mood, vocal, genre, BPM)
// ============================================================

interface DetectedStyle {
    promptTags: string[];
    genreBoost: string[];
    fusionHint: string[];
    mood: string;
    vocal: string;
    bpmHint: string;
}

const DEFAULT_STYLE: DetectedStyle = {
    promptTags: ["Pop", "Catchy", "Modern"],
    genreBoost: [], fusionHint: [],
    mood: "Energetic", vocal: "Powerful Belting",
    bpmHint: "BPM 120",
};

const STYLE_DETECTORS: { patterns: string[]; style: Partial<DetectedStyle> }[] = [
    {
        patterns: ["ラップ", "rap", "ヒップホップ", "hip hop", "hiphop", "mc", "韻", "フロウ", "flow", "リリック"],
        style: {
            promptTags: ["Hip Hop", "Rap", "Trap Beat", "808 Bass", "Hard-hitting"],
            genreBoost: ["ヒップホップ", "Hip Hop"],
            fusionHint: ["hip hop", "trap", "rap", "boom bap", "dirty south", "crunk", "drill", "g-funk"],
            mood: "Aggressive", vocal: "Raw Vocals", bpmHint: "BPM 85-95",
        }
    },
    {
        patterns: ["悪", "bad", "gangsta", "ギャング", "ワル", "ハード", "hard", "thug", "ゴリゴリ", "イカつい", "ドープ", "dope"],
        style: {
            promptTags: ["Aggressive", "Dark", "Menacing", "Heavy Bass", "Gritty"],
            genreBoost: ["ヒップホップ", "トラップ"],
            fusionHint: ["trap", "dark", "crunk", "drill", "dirty south", "aggressive"],
            mood: "Aggressive", vocal: "Raspy", bpmHint: "BPM 70-80, Dark",
        }
    },
    {
        patterns: ["ロック", "rock", "ギター", "guitar", "バンド", "band", "パンク", "punk"],
        style: {
            promptTags: ["Rock", "Electric Guitar", "Distortion", "Band Sound", "Drums"],
            genreBoost: ["ロック", "Rock", "パンク"],
            fusionHint: ["rock", "grunge", "punk", "metal", "guitar", "americana"],
            mood: "Energetic", vocal: "Powerful Belting", bpmHint: "BPM 140-160",
        }
    },
    {
        patterns: ["ジャズ", "jazz", "スウィング", "swing", "ブルース", "blues"],
        style: {
            promptTags: ["Jazz", "Smooth", "Saxophone", "Piano", "Swing Feel"],
            genreBoost: ["ジャズ", "Jazz", "ネオソウル"],
            fusionHint: ["jazz", "blues", "swing", "bossa nova", "soul", "big band"],
            mood: "Smooth", vocal: "Gentle Vibrato", bpmHint: "BPM 110, Swing",
        }
    },
    {
        patterns: ["エレクトロ", "electro", "テクノ", "techno", "edm", "ダンス", "dance", "クラブ", "club", "dj"],
        style: {
            promptTags: ["EDM", "Electronic", "Synth", "Drop", "Build Up"],
            genreBoost: ["EDM", "テクノ", "ハウス"],
            fusionHint: ["edm", "techno", "house", "trance", "electro", "drum and bass"],
            mood: "Euphoric", vocal: "Autotune", bpmHint: "BPM 128",
        }
    },
    {
        patterns: ["ポップ", "pop", "キャッチー", "catchy", "アイドル", "idol", "かわいい", "cute", "kawaii"],
        style: {
            promptTags: ["Pop", "Catchy", "Upbeat", "Bright", "Melodic"],
            genreBoost: ["シンセポップ", "J-Pop"],
            fusionHint: ["pop", "synth", "kawaii", "bubblegum", "city pop", "dance"],
            mood: "Uplifting", vocal: "Layered Harmony", bpmHint: "BPM 125",
        }
    },
    {
        patterns: ["レゲエ", "reggae", "レゲトン", "reggaeton", "ラテン", "latin", "サルサ", "salsa", "トロピカル", "tropical"],
        style: {
            promptTags: ["Reggaeton", "Latin", "Tropical", "Dembow", "Dancehall"],
            genreBoost: ["ラテン", "レゲトン", "アフロビーツ"],
            fusionHint: ["reggae", "reggaeton", "latin", "samba", "cumbia", "dancehall"],
            mood: "Groovy", vocal: "Warm Baritone", bpmHint: "BPM 95",
        }
    },
    {
        patterns: ["r&b", "アールアンドビー", "ソウル", "soul", "グルーヴ", "groove", "ファンク", "funk"],
        style: {
            promptTags: ["R&B", "Soul", "Groove", "Smooth", "Funky Bass"],
            genreBoost: ["R&B", "ソウル", "ネオソウル"],
            fusionHint: ["r&b", "soul", "funk", "neo-soul", "boogie", "motown"],
            mood: "Sensual", vocal: "Breath-heavy", bpmHint: "BPM 95, Groovy",
        }
    },
    {
        patterns: ["バラード", "ballad", "泣ける", "感動", "切ない", "sad", "悲しい", "失恋", "別れ"],
        style: {
            promptTags: ["Ballad", "Piano", "Strings", "Emotional", "Slow"],
            genreBoost: ["バラード", "アコースティック"],
            fusionHint: ["acoustic", "piano", "classical", "dream pop", "gospel"],
            mood: "Melancholic", vocal: "Gentle Vibrato", bpmHint: "BPM 68",
        }
    },
    {
        patterns: ["メタル", "metal", "ヘビー", "heavy", "デスメタル", "スラッシュ", "thrash"],
        style: {
            promptTags: ["Metal", "Heavy", "Distortion", "Double Bass Drum", "Aggressive"],
            genreBoost: ["メタル", "ロック"],
            fusionHint: ["metal", "grunge", "symphonic metal", "dark", "hardcore"],
            mood: "Aggressive", vocal: "Distorted", bpmHint: "BPM 160",
        }
    },
    {
        patterns: ["チル", "chill", "ローファイ", "lofi", "lo-fi", "まったり", "リラックス", "relax", "癒し"],
        style: {
            promptTags: ["Lo-fi", "Chill", "Relaxing", "Warm", "Tape Saturation", "Vinyl Crackle"],
            genreBoost: ["チルウェイブ", "ローファイ"],
            fusionHint: ["lo-fi", "chill", "ambient", "dreamy", "chillwave", "chillstep"],
            mood: "Peaceful", vocal: "Whisper", bpmHint: "BPM 78",
        }
    },
    {
        patterns: ["和風", "日本", "和", "侍", "samurai", "琴", "koto", "三味線", "桜"],
        style: {
            promptTags: ["Japanese Traditional", "Koto", "Shamisen", "Pentatonic"],
            genreBoost: ["和テイスト"],
            fusionHint: ["koto", "japanese", "tokyo", "shamisen"],
            mood: "Mysterious", vocal: "Ethereal", bpmHint: "BPM 105",
        }
    },
    {
        patterns: ["夏", "summer", "海", "beach", "太陽", "sun"],
        style: {
            promptTags: ["Tropical", "Upbeat", "Summer", "Beach Vibes"],
            genreBoost: ["ラテン", "EDM"],
            fusionHint: ["tropical", "surf", "reggae", "samba", "caribbean"],
            mood: "Uplifting", vocal: "Layered Harmony", bpmHint: "BPM 115",
        }
    },
    {
        patterns: ["冬", "winter", "雪", "snow", "クリスマス"],
        style: {
            promptTags: ["Atmospheric", "Cinematic", "Orchestral", "Nostalgic"],
            genreBoost: ["バラード", "クラシカル"],
            fusionHint: ["acoustic", "classical", "piano", "choral", "dreamy"],
            mood: "Nostalgic", vocal: "Gentle Vibrato", bpmHint: "BPM 72",
        }
    },
    {
        patterns: ["恋", "love", "恋愛", "好き", "愛", "片思い"],
        style: {
            promptTags: ["Romantic", "Smooth", "Warm", "Melodic"],
            genreBoost: ["R&B", "ポップ"],
            fusionHint: ["soul", "r&b", "dreamy", "bossa nova", "pop"],
            mood: "Romantic", vocal: "Breath-heavy", bpmHint: "BPM 100",
        }
    },
    {
        patterns: ["宇宙", "space", "星", "star", "銀河", "galaxy", "SF", "サイバー", "cyber", "未来", "future"],
        style: {
            promptTags: ["Futuristic", "Synth", "Atmospheric", "Cinematic"],
            genreBoost: ["EDM", "シンセ"],
            fusionHint: ["synth", "techno", "ambient", "trance", "glitch", "16-bit"],
            mood: "Cinematic", vocal: "Autotune", bpmHint: "BPM 118",
        }
    },
    {
        patterns: ["夜", "night", "深夜", "midnight", "月", "moon"],
        style: {
            promptTags: ["Dark", "Atmospheric", "Nocturnal", "Moody"],
            genreBoost: ["R&B", "チルウェイブ", "ジャズ"],
            fusionHint: ["dark", "ambient", "lo-fi", "dreamy", "soul", "jazz"],
            mood: "Mysterious", vocal: "Whisper", bpmHint: "BPM 88",
        }
    },
    {
        patterns: ["アニメ", "anime", "ボカロ", "vocaloid", "ゲーム", "game"],
        style: {
            promptTags: ["Anime Rock", "J-Pop", "High Energy", "Fast Tempo", "Synth Lead"],
            genreBoost: ["J-Pop", "デジタルロック"],
            fusionHint: ["j-pop", "rock", "synth", "kawaii future bass", "hyper"],
            mood: "Energetic", vocal: "Powerful Belting", bpmHint: "BPM 180",
        }
    },
];

function detectAndMerge(theme: string): DetectedStyle {
    const lower = theme.toLowerCase();
    const matched: Partial<DetectedStyle>[] = [];
    for (const d of STYLE_DETECTORS) {
        for (const p of d.patterns) {
            if (lower.includes(p.toLowerCase())) {
                matched.push(d.style);
                break;
            }
        }
    }
    if (matched.length === 0) return { ...DEFAULT_STYLE };

    const base = { ...DEFAULT_STYLE };
    const tags = new Set<string>();
    const boosts = new Set<string>();
    const fusions = new Set<string>();
    for (const m of matched) {
        m.promptTags?.forEach(t => tags.add(t));
        m.genreBoost?.forEach(t => boosts.add(t));
        m.fusionHint?.forEach(t => fusions.add(t));
        if (m.mood) base.mood = m.mood;
        if (m.vocal) base.vocal = m.vocal;
        if (m.bpmHint) base.bpmHint = m.bpmHint;
    }
    base.promptTags = [...tags];
    base.genreBoost = [...boosts];
    base.fusionHint = [...fusions];
    return base;
}

// Helpers
function pick<T>(arr: T[]): T { return arr[Math.floor(Math.random() * arr.length)]; }
function pickN<T>(arr: T[], n: number): T[] {
    return [...arr].sort(() => Math.random() - 0.5).slice(0, n);
}

// ============================================================
// Style Prompt Builder (mechanical — not AI-generated)
// ============================================================

function selectGenre(type: ConceptType, style: DetectedStyle): Genre {
    const all = [...TOP_GENRES_GLOBAL, ...TOP_GENRES_JAPAN];
    if (style.genreBoost.length > 0) {
        const boosted = all.filter(g =>
            style.genreBoost.some(b => g.name.includes(b) || g.tags.some(t => t.toLowerCase().includes(b.toLowerCase())))
        );
        if (boosted.length > 0) return pick(boosted);
    }
    if (type === 'Royal') return pick(TOP_GENRES_JAPAN);
    return pick(all);
}

function selectFusion(type: ConceptType, style: DetectedStyle): string {
    if (style.fusionHint.length > 0) {
        const matching = SUNO_GENRE_FUSIONS.filter(f =>
            style.fusionHint.some(h => f.toLowerCase().includes(h))
        );
        if (matching.length > 0) {
            if (type === 'Experimental') return pickN(matching, 2).join(" × ");
            return pick(matching);
        }
    }
    return pick(SUNO_GENRE_FUSIONS);
}

function buildPromptParts(type: ConceptType, style: DetectedStyle, fusion: string, spice?: typeof SPICES[0]): string[] {
    const parts: string[] = [];

    if (type === 'Royal') {
        parts.push(...style.promptTags.slice(0, 5));
    } else if (type === 'Trend') {
        parts.push(...style.promptTags.slice(0, 3));
        parts.push(fusion);
    } else {
        parts.push(...style.promptTags.slice(0, 2));
        parts.push(fusion);
    }

    parts.push(style.bpmHint, style.vocal, style.mood);
    if (spice) parts.push(spice.promptAddition);

    const typeTag: Record<ConceptType, string[]> = {
        Royal: ["Polished", "Radio-ready"],
        Trend: ["Trendy", "Modern Production"],
        Experimental: ["Experimental", "Avant-garde"],
    };
    parts.push(...typeTag[type]);

    return [...new Set(parts)];
}

// ============================================================
// Public API — builds style prompts, then calls Claude for content
// ============================================================

export interface PlanSpec {
    type: string;
    stylePrompt: string;
    genre: Genre;
    spice?: typeof SPICES[0];
    fusion: string;
}

export function buildPlans(theme: string, spiceLevel: number): PlanSpec[] {
    const style = detectAndMerge(theme);
    const types: ConceptType[] = ['Royal', 'Trend', 'Experimental'];

    return types.map(type => {
        const genre = selectGenre(type, style);
        const spice = (type === 'Experimental' || (spiceLevel > 30 && Math.random() * 100 < spiceLevel))
            ? pick(SPICES) : undefined;
        const fusion = selectFusion(type, style);
        const promptParts = buildPromptParts(type, style, fusion, spice);

        return {
            type: type.toLowerCase(),
            stylePrompt: promptParts.join(", "),
            genre,
            spice,
            fusion,
        };
    });
}

// Fallback when Claude API fails
export function generateFallback(theme: string, plans: PlanSpec[]): GeneratedOutput[] {
    return plans.map(plan => ({
        conceptPitch: `「${theme}」をテーマにした${plan.type}プラン。Style: ${plan.stylePrompt}`,
        stylePrompt: plan.stylePrompt,
        lyricsSkeleton: `[テーマ: ${theme}]\n[Style: ${plan.stylePrompt}]\n\n※ AI歌詞生成に失敗しました。上記のスタイルプロンプトをSunoに直接入力してください。`,
        explanation: `${plan.genre.description}をベースにした構成。${plan.spice ? `「${plan.spice.name}」で差別化。` : ''}`,
        titleName: `${theme}のカケラ / Echoes of ${theme}`,
        productionTips: `🎯 Style of Music: 「${plan.stylePrompt}」を入力\n💡 複数テイク生成→ベスト選択が最も効率的`,
    }));
}
