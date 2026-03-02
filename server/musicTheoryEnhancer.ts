/**
 * Music Theory Enhancer
 * Advanced music theory knowledge for better Suno prompt generation
 */

export interface EnhancedStylePrompt {
    basePrompt: string;
    advancedTags: string[];
    musicTheory: MusicTheoryInsight;
    productionTips: string[];
    fxTagSuggestions: FxTagSuggestion[];
}

export interface MusicTheoryInsight {
    keySignature: string;
    scaleType: string;
    chordProgression: string;
    rhythmPattern: string;
    harmonicTexture: string;
}

export interface FxTagSuggestion {
    section: string;
    tags: string[];
    purpose: string;
    example: string;
}

/**
 * ジャンル別の音楽理論的特徴データベース
 */
const GENRE_MUSIC_THEORY: Record<string, MusicTheoryInsight> = {
    'hiphop': {
        keySignature: 'A minor, D minor, E minor (ダークな雰囲気)',
        scaleType: 'Aeolian (ナチュラルマイナー), Phrygian (緊張感)',
        chordProgression: 'i-VI-III-VII (例: Am-F-C-G), i-IV-v (例: Am-Dm-Em)',
        rhythmPattern: '16分ハイハット刻み、808ベースのシンコペーション',
        harmonicTexture: 'シンプルなコード進行、ベースラインが主役',
    },
    'trap': {
        keySignature: 'G minor, C minor, F# minor',
        scaleType: 'Harmonic Minor (エキゾチック感), Phrygian Dominant',
        chordProgression: 'i-VI-III (例: Gm-Eb-Bb), シンプルな2-3コードループ',
        rhythmPattern: 'ハイハットの32分音符ロール、半拍ずれたスネア',
        harmonicTexture: 'ドローン的ベース、上物の動きで変化',
    },
    'pop': {
        keySignature: 'C major, G major, D major (明るい)', 'A minor, E minor (切ない)',
        scaleType: 'Major Scale (明るい), Natural Minor (メランコリック)',
        chordProgression: 'I-V-vi-IV (例: C-G-Am-F), vi-IV-I-V (逆回転)',
        rhythmPattern: '4つ打ちキック、8分のスネア、16分ハイハット',
        harmonicTexture: 'レイヤードボーカル、シンセパッド、明確なメロディ',
    },
    'rock': {
        keySignature: 'E major, A major, D major (ギター向け)',
        scaleType: 'Major/Minor Pentatonic, Mixolydian (ロックらしさ)',
        chordProgression: 'I-IV-V (例: E-A-B), I-♭VII-IV (例: E-D-A)',
        rhythmPattern: '8ビート、16ビート、パワフルなバックビート',
        harmonicTexture: 'ディストーションギター、強いベースライン',
    },
    'jazz': {
        keySignature: 'B♭, E♭, F (管楽器向け), 頻繁な転調',
        scaleType: 'Dorian, Mixolydian, Altered Scale, Bebop Scale',
        chordProgression: 'ii-V-I (例: Dm7-G7-Cmaj7), I-VI-ii-V',
        rhythmPattern: 'スウィング、シンコペーション豊富',
        harmonicTexture: '複雑なボイシング、テンションコード多用',
    },
    'edm': {
        keySignature: 'A minor, D minor, G major, F major',
        scaleType: 'Major/Minor, 時にPhrygian Dominant',
        chordProgression: 'i-VI-III-VII, I-V-vi-IV, シンプルループ',
        rhythmPattern: '4つ打ち、ビルドアップ時の16分フィル',
        harmonicTexture: 'レイヤー重視、サイドチェイン、LFO変調',
    },
    'r&b': {
        keySignature: 'E♭, B♭, A♭ (ソウルフル)',
        scaleType: 'Minor Pentatonic, Blues Scale, Mixolydian',
        chordProgression: 'ii-V-I-VI, i-iv-v with 7th extensions',
        rhythmPattern: 'シャッフルビート、レイドバック',
        harmonicTexture: '7th, 9th コード多用、スムースボイシング',
    },
    'reggae': {
        keySignature: 'G major, D major, A major',
        scaleType: 'Major Scale, Minor Pentatonic',
        chordProgression: 'I-V-vi-IV, I-IV-V',
        rhythmPattern: 'オフビートスカンク (2&4拍)、ワンドロップ',
        harmonicTexture: 'クリーンギター、太いベース、オルガン',
    },
    'metal': {
        keySignature: 'E minor, D minor, C# minor (ドロップチューニング)',
        scaleType: 'Phrygian, Locrian, Harmonic Minor',
        chordProgression: 'パワーコード進行、クロマチック動き',
        rhythmPattern: 'ダブルバスドラム、ブラストビート',
        harmonicTexture: '極度のディストーション、palm muting、ブレイクダウン',
    },
    'lofi': {
        keySignature: 'D minor, A minor, F major',
        scaleType: 'Natural Minor, Dorian',
        chordProgression: 'ii-V-I-VI with 7th/9th, 循環コード',
        rhythmPattern: 'ローファイビート、わずかにスウィング、静かなスネア',
        harmonicTexture: 'ローパスフィルター、ビニールクラックル、ウォームサチュレーション',
    },
};

/**
 * FXタグの戦略的使用ガイド
 */
export const FX_TAG_STRATEGIES: FxTagSuggestion[] = [
    {
        section: 'Intro',
        tags: ['[Instrumental]', '[Atmospheric Pad]', '[Reversed Reverb]', '[Build]'],
        purpose: '聴き手を引き込む雰囲気作り',
        example: '[Instrumental Intro with Atmospheric Pad]\n[Building tension]\n',
    },
    {
        section: 'Verse 1',
        tags: ['[Intimate]', '[Whisper]', '[Dry Vocal]', '[Gentle]'],
        purpose: '物語の導入、親密さの演出',
        example: '[Verse 1: Whisper, Intimate]\n歌詞...\n',
    },
    {
        section: 'Pre-Chorus',
        tags: ['[Building]', '[Layered Vocals]', '[Rising Energy]', '[Tension]'],
        purpose: 'サビへの期待感を高める',
        example: '[Pre-Chorus: Building, Layered Harmony]\n歌詞...\n',
    },
    {
        section: 'Chorus',
        tags: ['[Powerful]', '[Belting]', '[Harmonize]', '[Full Band]', '[Drop]'],
        purpose: 'エネルギーのピーク、印象的なフック',
        example: '[Chorus: Powerful Belting, Full Production]\n歌詞...\n[Beat Drop]\n',
    },
    {
        section: 'Verse 2',
        tags: ['[Conversational]', '[Slight Distortion]', '[Ad-lib Background]'],
        purpose: 'Verse 1との差別化、深化',
        example: '[Verse 2: Conversational with subtle Ad-libs]\n歌詞...\n',
    },
    {
        section: 'Bridge',
        tags: ['[Falsetto]', '[Breakdown]', '[Stripped Down]', '[Key Change +1]', '[Emotional Peak]'],
        purpose: '展開の転換点、感情のクライマックス',
        example: '[Bridge: Stripped Down, then Building]\n[Falsetto on emotional lines]\n歌詞...\n[Building to climax]\n',
    },
    {
        section: 'Final Chorus',
        tags: ['[All Out]', '[Choir Backing]', '[Maximum Energy]', '[Extended]'],
        purpose: '最大限のカタルシス',
        example: '[Final Chorus: Maximum Energy with Choir]\n歌詞...\n[Extended ending]\n',
    },
    {
        section: 'Outro',
        tags: ['[Fading]', '[Instrumental]', '[Echoing]', '[Silence]', '[Reversed]'],
        purpose: '余韻を残す終わり方',
        example: '[Outro: Fading with Echoing Vocals]\n[Instrumental fadeout]\n[End]\n',
    },
];

/**
 * プロダクションTips生成（ジャンル別）
 */
export function getAdvancedProductionTips(genre: string, mood: string, bpm: number): string[] {
    const tips: string[] = [];

    // ジャンル別Tips
    const genreTips: Record<string, string[]> = {
        'hiphop': [
            '🎹 808ベース: 60-80Hzにピーク、サイドチェインでキックと共存',
            '🎛️ ハイハット: 12-15kHzブースト、微妙なベロシティ変化で人間らしさ',
            '📊 ダイナミクス: Verse時は-6dB、Chorus時は0dBを目指す',
        ],
        'trap': [
            '🔊 ベース: サブベース (40-60Hz) と ミッドベース (100-200Hz) のレイヤー',
            '⚡ ハイハットロール: 32分音符、ベロシティ変化で立体感',
            '🎚️ スネア: 200-250Hzカット、2-4kHzブースト',
        ],
        'pop': [
            '🎤 ボーカル: 2-5kHzブースト、12kHz以上のエアー感',
            '🎹 シンセパッド: サイドチェインでボーカルに空間を作る',
            '🥁 ドラム: パンチを出すため、80-100Hzと3-5kHzをブースト',
        ],
        'edm': [
            '💥 ドロップ: ビルドアップ後の0.5秒の沈黙が効果的',
            '🌊 サイドチェイン: キックに対して4:1圧縮、30ms attack',
            '✨ トランジション: ホワイトノイズスウィープ、リバースシンバル',
        ],
        'rock': [
            '🎸 ギター: ダブルトラッキング、左右にハードパン',
            '🥁 ドラム: ルームマイクを30%ミックス、自然な空間感',
            '🔊 ベース: ミッドレンジ (500Hz-1kHz) で存在感',
        ],
    };

    tips.push(...(genreTips[genre.toLowerCase()] || genreTips['pop']));

    // BPM別Tips
    if (bpm < 90) {
        tips.push('⏱️ スローテンポ: リバーブ長め (2-3秒)、スペーシーな空間');
    } else if (bpm > 140) {
        tips.push('⚡ ハイテンポ: タイトなリバーブ、明確なトランジェント');
    }

    // Mood別Tips
    if (mood.toLowerCase().includes('dark') || mood.toLowerCase().includes('aggressive')) {
        tips.push('🌑 ダークムード: 低域強調、ディストーション、リバース音源');
    } else if (mood.toLowerCase().includes('uplifting') || mood.toLowerCase().includes('energetic')) {
        tips.push('☀️ アップリフティング: 高域クリア、明るいコード、レイヤードハーモニー');
    }

    return tips.slice(0, 5); // 最大5つ
}

/**
 * 強化されたスタイルプロンプト生成
 */
export function generateEnhancedStylePrompt(
    genre: string,
    mood: string,
    bpm: number,
    theme: string
): EnhancedStylePrompt {
    const genreLower = genre.toLowerCase();
    const musicTheory = GENRE_MUSIC_THEORY[genreLower] || GENRE_MUSIC_THEORY['pop'];

    // 基本プロンプト構築
    const baseParts = [
        genre,
        mood,
        `BPM ${bpm}`,
    ];

    // 高度なタグ追加
    const advancedTags: string[] = [];

    // ジャンル特有の楽器/要素
    const genreInstruments: Record<string, string[]> = {
        'hiphop': ['808 Bass', 'Hi-Hat Roll', 'Trap Snare', 'Vinyl Crackle'],
        'pop': ['Synth Pad', 'Electric Piano', 'Layered Vocals', 'Bright Percussion'],
        'rock': ['Distorted Electric Guitar', 'Power Chords', 'Driving Bass', 'Crash Cymbals'],
        'jazz': ['Saxophone', 'Piano Comping', 'Walking Bass', 'Brush Drums'],
        'edm': ['Supersaws', 'Sidechain Compression', 'Build Up', 'Drop', 'White Noise'],
        'r&b': ['Smooth Keys', 'Warm Bass', 'Sultry Vocals', 'Light Hi-Hats'],
    };

    advancedTags.push(...(genreInstruments[genreLower]?.slice(0, 3) || []));

    // ボーカルスタイル推奨
    const vocalStyles: Record<string, string> = {
        'hiphop': 'Raspy Flow',
        'trap': 'Autotune Heavy',
        'pop': 'Polished Vocals',
        'rock': 'Powerful Belting',
        'jazz': 'Smooth Vibrato',
        'edm': 'Pitched Up Chops',
        'r&b': 'Breath-heavy Runs',
        'metal': 'Distorted Screams',
        'lofi': 'Intimate Whisper',
    };

    advancedTags.push(vocalStyles[genreLower] || 'Clear Vocals');

    const basePrompt = [...baseParts, ...advancedTags].join(', ');

    return {
        basePrompt,
        advancedTags,
        musicTheory,
        productionTips: getAdvancedProductionTips(genre, mood, bpm),
        fxTagSuggestions: FX_TAG_STRATEGIES,
    };
}

/**
 * 戦略的スパイス解説生成
 */
export function generateSpiceExplanation(spice: string, genre: string): string {
    const explanations: Record<string, string> = {
        'autotune': `
🎙️ **オートチューン戦略**
- **効果**: ピッチ補正 + ロボティック質感でモダンサウンドを演出
- **適用方法**: "Autotune Heavy" タグを Style に追加
- **${genre}との相性**: トラップ、ポップでは定番。ボーカルチョップ、ハーモニーレイヤーに最適
- **調整ヒント**: 速めのリターン (5-10ms) でT-Pain効果、遅め (50ms+) で自然な補正`,

        'reverb': `
🌊 **リバーブ戦略**
- **効果**: 空間の深さ、雰囲気、感情的距離感を操作
- **適用方法**: "Spacious Reverb", "Cathedral Reverb" などを追加
- **${genre}との相性**: バラード、アンビエントで特に効果的
- **調整ヒント**: Verse は短め (0.8-1.5s)、Chorus は長め (2-4s) で対比を作る`,

        'distortion': `
🔥 **ディストーション戦略**
- **効果**: エッジ、攻撃性、存在感を増強
- **適用方法**: "Distorted", "Gritty", "Overdriven" タグを使用
- **${genre}との相性**: ロック、メタル、インダストリアルで必須
- **調整ヒント**: ボーカルには軽め、ギター/ベースには強めに適用`,

        'delay': `⏱️ **ディレイ戦略**
- **効果**: リズミカルな反復、空間の広がり
- **適用方法**: "Ping Pong Delay", "Slapback Echo" などを指定
- **${genre}との相性**: ダブ、EDM、ポストロックで効果的
- **調整ヒント**: テンポシンク (1/4, 1/8) でグルーヴに乗せる`,
    };

    return explanations[spice.toLowerCase()] || `**${spice}**: このスパイスで楽曲に独自の個性を加えます`;
}
