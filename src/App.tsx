import { useState, useEffect } from 'react'
import ConceptForm from './components/ConceptForm'
import ResultCard from './components/ResultCard'
import { generateTrendReport } from './data/trends'
import type { GeneratedOutput, TrendReport, ResearchData } from './types'

function App() {
  const [results, setResults] = useState<GeneratedOutput[] | null>(null);
  const [trendReport, setTrendReport] = useState<TrendReport>(() => generateTrendReport());
  const [researchStatus, setResearchStatus] = useState<'idle' | 'live' | 'fallback'>('idle');
  const [isTrendLoading, setIsTrendLoading] = useState(true);

  useEffect(() => {
    async function fetchDailyTrend() {
      try {
        const res = await fetch('/api/daily-trend');
        if (res.ok) {
          const report = await res.json();
          setTrendReport(report);
          setResearchStatus('live');
        } else {
          setResearchStatus('fallback');
        }
      } catch (e) {
        setResearchStatus('fallback');
      } finally {
        setIsTrendLoading(false);
      }
    }
    fetchDailyTrend();
  }, []);

  const handleGenerate = (outputs: GeneratedOutput[], researchData?: ResearchData) => {
    // Generate fresh trend report with research data
    const newReport = generateTrendReport(researchData);
    setTrendReport(newReport);
    setResults(outputs);

    // Update research status indicator
    if (researchData && (researchData.redditTips.length > 0 || researchData.billboardTrends.length > 0)) {
      setResearchStatus('live');
    } else {
      setResearchStatus('fallback');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-purple-500/30 pb-20">
      <header className="text-center py-10 animate-fade-in">
        <h1 className="text-4xl md:text-5xl font-black mb-2">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-orange-400">
            Suno コンセプト・ジェネレーター
          </span>
        </h1>
        <p className="text-gray-400 mt-2 text-sm">
          🔍 リアルタイム調査 × Claude AI — プロ品質の音楽企画を生成
        </p>
      </header>

      <main className="max-w-4xl mx-auto px-4">
        {/* Dynamic Trend Report */}
        <section className="mb-10 bg-gray-800/50 border border-gray-700 p-6 rounded-xl animate-fade-in grid md:grid-cols-2 gap-8 min-h-[160px]">
          {isTrendLoading ? (
            <div className="col-span-1 md:col-span-2 flex items-center justify-center p-8 text-gray-400">
              <span className="flex items-center gap-3">
                <svg className="animate-spin h-6 w-6 text-purple-500" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                AIが最新トレンドをディープ分析中...
              </span>
            </div>
          ) : (
            <>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-500">
                    {trendReport.title}
                  </h2>
                  {researchStatus === 'live' && (
                    <span className="text-xs bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full border border-green-500/30 animate-pulse">
                      🟢 LIVE
                    </span>
                  )}
                  {researchStatus === 'fallback' && (
                    <span className="text-xs bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-500/30">
                      📦 Static
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap">{trendReport.content}</p>
              </div>
              <div>
                <h2 className="text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-3">
                  {trendReport.lyricsTitle}
                </h2>
                <p className="text-sm text-gray-400 leading-relaxed whitespace-pre-wrap">{trendReport.lyricsContent}</p>
              </div>
            </>
          )}
        </section>

        {/* Input Form */}
        <section className="mb-10 animate-fade-in" style={{ animationDelay: '0.1s' }}>
          <ConceptForm onGenerate={handleGenerate} />
        </section>

        {/* Generated Results */}
        {results && (
          <section className="animate-fade-in" style={{ animationDelay: '0.2s' }}>
            <ResultCard outputs={results} />
          </section>
        )}
      </main>
    </div>
  )
}

export default App
