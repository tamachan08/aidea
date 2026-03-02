export interface Genre {
    name: string;
    tags: string[];
    description: string;
}

export interface Spice {
    name: string;
    description: string;
    promptAddition: string;
}

export interface Concept {
    title: string;
    genre: Genre;
    spice?: Spice;
    mood: string;
    theme: string;
    vocalTexture: string;
}

export interface GeneratedOutput {
    conceptPitch: string;
    stylePrompt: string;
    lyricsSkeleton: string;
    explanation: string;
    titleName: string;
    productionTips: string;
    musicTheory?: string;
    fxStrategy?: string;
}

export interface TrendReport {
    title: string;
    content: string;
    lyricsTitle: string;
    lyricsContent: string;
}

export interface ResearchData {
    redditTips: string[];
    billboardTrends: string[];
    sunoUpdates: string[];
    fetchedAt: number;
}
