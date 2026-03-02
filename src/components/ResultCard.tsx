import React, { useState } from 'react';
import type { GeneratedOutput } from '../types';

interface ResultCardProps {
    outputs: GeneratedOutput[];
}

const ResultCard: React.FC<ResultCardProps> = ({ outputs }) => {
    const [activeTab, setActiveTab] = useState(0);
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const activeData = outputs[activeTab];

    const titles = ["👑 王道プラン", "🔥 トレンドプラン", "🧪 実験的プラン"];
    const colors = ["from-blue-400 to-cyan-500", "from-purple-400 to-pink-500", "from-orange-400 to-red-500"];

    const copyToClipboard = (text: string, field: string) => {
        navigator.clipboard.writeText(text).then(() => {
            setCopiedField(field);
            setTimeout(() => setCopiedField(null), 2000);
        });
    };

    return (
        <div className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden">
            <div className="flex border-b border-gray-700">
                {titles.map((title, i) => (
                    <button
                        key={i}
                        onClick={() => setActiveTab(i)}
                        className={`flex-1 py-3 px-4 text-sm font-semibold transition-all ${activeTab === i
                                ? `text-white bg-gradient-to-r ${colors[i]} shadow-lg`
                                : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
                            }`}
                    >
                        {title}
                    </button>
                ))}
            </div>

            <div className="p-6 space-y-6">
                {/* Song Title */}
                <div className="bg-gradient-to-r from-gray-900 to-gray-800 p-4 rounded-lg border border-yellow-500/30">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-yellow-400">🎵 楽曲タイトル案</h4>
                        <button
                            onClick={() => copyToClipboard(activeData.titleName, 'title')}
                            className="text-xs text-gray-400 hover:text-white transition-colors"
                        >
                            {copiedField === 'title' ? '✅ Copied!' : '📋 コピー'}
                        </button>
                    </div>
                    <p className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-400">
                        {activeData.titleName}
                    </p>
                </div>

                {/* Concept Pitch */}
                <div className="space-y-2">
                    <h3 className={`text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r ${colors[activeTab]}`}>
                        コンセプト
                    </h3>
                    <p className="text-gray-300 italic leading-relaxed">{activeData.conceptPitch}</p>
                </div>

                {/* Suno Style Prompt */}
                <div className="bg-black/30 p-4 rounded-lg border border-purple-500/30">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-purple-400">🎛️ Suno スタイルプロンプト</h4>
                        <button
                            onClick={() => copyToClipboard(activeData.stylePrompt, 'style')}
                            className="text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded bg-gray-700/50 hover:bg-gray-600/50"
                        >
                            {copiedField === 'style' ? '✅ Copied!' : '📋 コピー'}
                        </button>
                    </div>
                    <code className="text-green-400 text-sm block whitespace-pre-wrap">{activeData.stylePrompt}</code>
                </div>

                {/* Music Theory Section (NEW) */}
                {activeData.musicTheory && (
                    <div className="bg-indigo-900/20 p-4 rounded-lg border border-indigo-500/30">
                        <h4 className="text-sm font-semibold text-indigo-300 mb-2">🎼 音楽理論的特徴</h4>
                        <p className="text-sm text-gray-300 leading-relaxed">{activeData.musicTheory}</p>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Strategy & Explanation */}
                    <div className="bg-gray-900/50 p-4 rounded-lg">
                        <h4 className="text-sm font-semibold text-blue-400 mb-2">📊 戦略・スパイス解説</h4>
                        <p className="text-sm text-gray-400 leading-relaxed">{activeData.explanation}</p>
                    </div>

                    {/* FX Strategy (NEW) */}
                    {activeData.fxStrategy && (
                        <div className="bg-gray-900/50 p-4 rounded-lg border border-pink-500/20">
                            <h4 className="text-sm font-semibold text-pink-400 mb-2">✨ FXタグ戦略</h4>
                            <p className="text-sm text-gray-400 leading-relaxed">{activeData.fxStrategy}</p>
                        </div>
                    )}
                </div>

                {/* Production Tips */}
                <div className="bg-gray-900/50 p-4 rounded-lg border border-green-500/20">
                    <h4 className="text-sm font-semibold text-green-400 mb-2">💡 制作Tips</h4>
                    <div className="text-sm text-gray-400 space-y-1.5">
                        {activeData.productionTips.split('\n').map((tip, i) => (
                            tip.trim() && <p key={i} className="leading-relaxed">{tip}</p>
                        ))}
                    </div>
                </div>

                {/* Lyrics */}
                <div className="bg-gray-900/50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                        <h4 className="text-sm font-semibold text-yellow-400">📝 歌詞構成アイデア (FXタグ付)</h4>
                        <button
                            onClick={() => copyToClipboard(activeData.lyricsSkeleton, 'lyrics')}
                            className="text-xs text-gray-400 hover:text-white transition-colors px-2 py-1 rounded bg-gray-700/50 hover:bg-gray-600/50"
                        >
                            {copiedField === 'lyrics' ? '✅ Copied!' : '📋 コピー'}
                        </button>
                    </div>
                    <pre className="text-xs text-gray-400 whitespace-pre-wrap font-mono h-[400px] overflow-y-auto custom-scrollbar leading-relaxed">
                        {activeData.lyricsSkeleton}
                    </pre>
                </div>
            </div>
        </div>
    );
};

export default ResultCard;
