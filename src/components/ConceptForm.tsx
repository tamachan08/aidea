import React, { useState } from 'react';
import type { GeneratedOutput, ResearchData } from '../types';

interface ThemeProposal {
    theme: string;
    category: string;
    reasoning: string;
    targetAudience: string;
    viralPotential: number;
}

interface ImageIdea {
    concept: string;
    visualElements: string[];
    mood: string;
    colorPalette: string;
}

interface TrendAnalysis {
    musicTrends: string[];
    lyricsTrends: string[];
    themeProposals: ThemeProposal[];
    imageIdeas: ImageIdea[];
}

interface ConceptFormProps {
    onGenerate: (outputs: GeneratedOutput[], researchData?: ResearchData) => void;
}

const ConceptForm: React.FC<ConceptFormProps> = ({ onGenerate }) => {
    const [theme, setTheme] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingStatus, setLoadingStatus] = useState('');
    const [showProposals, setShowProposals] = useState(false);
    const [isLoadingProposals, setIsLoadingProposals] = useState(false);
    const [proposalKeyword, setProposalKeyword] = useState('');
    const [trendAnalysis, setTrendAnalysis] = useState<TrendAnalysis | null>(null);

    const handleGenerateProposals = async () => {
        setIsLoadingProposals(true);
        try {
            // Get research data first
            const researchRes = await fetch('/api/research');
            if (!researchRes.ok) throw new Error('Research API failed');
            const researchData = await researchRes.json() as ResearchData;

            // Get enhanced trend analysis with theme proposals
            const analysisRes = await fetch('/api/enhanced-trends', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    researchData,
                    userKeyword: proposalKeyword
                }),
            });

            if (!analysisRes.ok) throw new Error('Enhanced trends API failed');
            const analysis = await analysisRes.json() as TrendAnalysis;

            setTrendAnalysis(analysis);
            setShowProposals(true);
        } catch (error) {
            console.error('Failed to generate proposals:', error);
            alert('企画案の生成に失敗しました。再試行してください。');
        } finally {
            setIsLoadingProposals(false);
        }
    };

    const handleSelectTheme = (selectedTheme: string) => {
        setTheme(selectedTheme);
        setShowProposals(false);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        const effectiveTheme = theme || "自由なテーマ";

        try {
            // Step 1: Research
            setLoadingStatus('🔍 トレンドリサーチ中...');
            let researchData: ResearchData | undefined;
            try {
                const res = await fetch('/api/research');
                if (res.ok) {
                    researchData = await res.json();
                }
            } catch {
                console.log('Research API unavailable');
            }

            // Step 2: Claude generates EVERYTHING (style + lyrics + pitch + tips)
            setLoadingStatus('🤖 Claude AIが分析・作詞中...');
            try {
                const apiRes = await fetch('/api/generate', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        theme: effectiveTheme,
                        researchData,
                    }),
                });

                if (!apiRes.ok) {
                    const errData = await apiRes.json().catch(() => ({})) as { error?: string };
                    throw new Error(errData.error || `API error: ${apiRes.status}`);
                }

                const data = await apiRes.json() as {
                    results: Array<{
                        planType?: string;
                        stylePrompt?: string;
                        conceptPitch?: string;
                        lyrics?: string;
                        titleSuggestions?: string;
                        productionTips?: string;
                        explanation?: string;
                    }>;
                };

                const outputs: GeneratedOutput[] = data.results.map((ai) => ({
                    conceptPitch: ai.conceptPitch || `「${effectiveTheme}」プラン`,
                    stylePrompt: ai.stylePrompt || 'Pop, Modern, Catchy',
                    lyricsSkeleton: ai.lyrics || '※ 歌詞生成に失敗しました',
                    explanation: ai.explanation || '',
                    titleName: ai.titleSuggestions || effectiveTheme,
                    productionTips: ai.productionTips || '',
                }));

                onGenerate(outputs, researchData);
            } catch (err) {
                console.error('Claude API failed:', err);
                setLoadingStatus('⚠️ AI接続失敗');

                // Minimal fallback
                const fallback: GeneratedOutput[] = [{
                    conceptPitch: `「${effectiveTheme}」— AI生成に失敗しました。再試行してください。`,
                    stylePrompt: 'Pop, Modern',
                    lyricsSkeleton: `エラー: ${err instanceof Error ? err.message : String(err)}`,
                    explanation: '再度生成ボタンを押してみてください。',
                    titleName: effectiveTheme,
                    productionTips: '',
                }];
                onGenerate(fallback, researchData);
            }
        } finally {
            setIsLoading(false);
            setLoadingStatus('');
        }
    };

    return (
        <>
            <form onSubmit={handleSubmit} className="bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-700 space-y-5">
                <div>
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-2">
                        <label className="block text-sm font-medium text-gray-300">🎨 テーマ・イメージ</label>
                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <input
                                type="text"
                                value={proposalKeyword}
                                onChange={(e) => setProposalKeyword(e.target.value)}
                                placeholder="例: サイバーパンク, 失恋 (任意)"
                                className="bg-gray-900 border border-gray-600 rounded-md px-3 py-1.5 text-xs text-white focus:ring-1 focus:ring-blue-500 outline-none w-full sm:w-48 placeholder-gray-500"
                                disabled={isLoadingProposals}
                            />
                            <button
                                type="button"
                                onClick={handleGenerateProposals}
                                disabled={isLoadingProposals}
                                className="whitespace-nowrap text-xs bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-500 hover:to-cyan-500 text-white px-3 py-1.5 rounded-md transition-all disabled:opacity-50 disabled:cursor-wait"
                            >
                                {isLoadingProposals ? '生成中...' : '💡 企画案を提案'}
                            </button>
                        </div>
                    </div>
                    <textarea
                        value={theme}
                        onChange={(e) => setTheme(e.target.value)}
                        placeholder={"例：めちゃくちゃ悪そうなラップ、ヒップホップ\n例：夏の終わりの切ないバラード\n例：サイバーパンクな近未来テクノ\n例：和風×ジャズの大人な夜"}
                        rows={3}
                        className="w-full bg-gray-900 border border-gray-600 rounded-lg px-3 py-2 text-white focus:ring-2 focus:ring-purple-500 outline-none placeholder-gray-500 resize-none"
                    />
                    <p className="text-xs text-gray-500 mt-1">テーマを書くだけでClaude AIがスタイル分析・歌詞・タイトル・制作Tipsを全て生成します</p>
                </div>

                <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full ${isLoading
                        ? 'bg-gray-600 cursor-wait'
                        : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 transform hover:scale-[1.02]'
                        } text-white font-bold py-3 rounded-lg transition-all shadow-lg`}
                >
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                            </svg>
                            {loadingStatus}
                        </span>
                    ) : (
                        '🚀 Claude AI で企画案を生成する (3パターン)'
                    )}
                </button>
            </form>

            {/* Theme Proposals Modal */}
            {showProposals && trendAnalysis && (
                <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
                    <div className="bg-gray-900 rounded-2xl shadow-2xl border border-gray-700 max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
                        {/* Header */}
                        <div className="bg-gradient-to-r from-blue-600 to-cyan-600 p-6 flex items-center justify-between">
                            <h2 className="text-2xl font-bold text-white">💡 AI生成 トレンド企画案</h2>
                            <button
                                onClick={() => setShowProposals(false)}
                                className="text-white hover:text-gray-200 text-2xl font-bold"
                            >
                                ✕
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-8">
                            {/* Trend Insights */}
                            <section className="grid md:grid-cols-2 gap-6">
                                <div className="bg-gray-800/50 p-4 rounded-lg border border-blue-500/30">
                                    <h3 className="text-lg font-bold text-blue-400 mb-3">🎵 リアルタイム音楽動向</h3>
                                    <ul className="space-y-2 text-sm text-gray-300">
                                        {trendAnalysis.musicTrends.map((trend, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-blue-400 mt-1">•</span>
                                                <span>{trend}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-gray-800/50 p-4 rounded-lg border border-purple-500/30">
                                    <h3 className="text-lg font-bold text-purple-400 mb-3">✍️ 歌詞クリエイティブ最前線</h3>
                                    <ul className="space-y-2 text-sm text-gray-300">
                                        {trendAnalysis.lyricsTrends.map((trend, i) => (
                                            <li key={i} className="flex items-start gap-2">
                                                <span className="text-purple-400 mt-1">•</span>
                                                <span>{trend}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </section>

                            {/* Theme Proposals */}
                            <section>
                                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
                                    🎯 テーマ提案 (クリックで選択)
                                </h3>
                                <div className="grid gap-4">
                                    {trendAnalysis.themeProposals.map((proposal, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSelectTheme(proposal.theme)}
                                            className="bg-gray-800 hover:bg-gray-700 border border-gray-600 hover:border-yellow-500 rounded-lg p-4 text-left transition-all transform hover:scale-[1.02]"
                                        >
                                            <div className="flex items-start justify-between gap-4">
                                                <div className="flex-1">
                                                    <div className="flex items-center gap-2 mb-2">
                                                        <h4 className="text-lg font-bold text-yellow-300">{proposal.theme}</h4>
                                                        <span className="text-xs bg-cyan-500/20 text-cyan-300 px-2 py-0.5 rounded-full border border-cyan-500/30">
                                                            {proposal.category}
                                                        </span>
                                                    </div>
                                                    <p className="text-sm text-gray-400 mb-2">{proposal.reasoning}</p>
                                                    <div className="flex items-center gap-4 text-xs text-gray-500">
                                                        <span>👥 {proposal.targetAudience}</span>
                                                        <span className="flex items-center gap-1">
                                                            🔥 バイラル度:
                                                            <span className="text-orange-400 font-bold">{proposal.viralPotential}/10</span>
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            </section>

                            {/* Visual Ideas */}
                            <section>
                                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-red-500 mb-4">
                                    🎨 ビジュアルイメージ提案
                                </h3>
                                <div className="grid md:grid-cols-3 gap-4">
                                    {trendAnalysis.imageIdeas.map((idea, i) => (
                                        <div key={i} className="bg-gray-800/50 border border-pink-500/30 rounded-lg p-4">
                                            <h4 className="text-md font-bold text-pink-300 mb-2">{idea.concept}</h4>
                                            <div className="space-y-2 text-sm">
                                                <div>
                                                    <span className="text-gray-400">要素:</span>
                                                    <div className="flex flex-wrap gap-1 mt-1">
                                                        {idea.visualElements.map((el, j) => (
                                                            <span key={j} className="text-xs bg-gray-700 text-gray-300 px-2 py-0.5 rounded">
                                                                {el}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div>
                                                    <span className="text-gray-400">ムード:</span>
                                                    <span className="text-gray-300 ml-2">{idea.mood}</span>
                                                </div>
                                                <div>
                                                    <span className="text-gray-400">カラー:</span>
                                                    <span className="text-gray-300 ml-2">{idea.colorPalette}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default ConceptForm;
