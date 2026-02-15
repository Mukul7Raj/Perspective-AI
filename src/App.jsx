import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  RotateCcw,
  MessageSquare,
  AlertTriangle,
  Heart,
  Sparkles,
  Search,
  Zap,
  ShieldCheck,
  Cpu,
  Clipboard,
  Check,
  Share2,
  Twitter
} from 'lucide-react'
import { analyzePerspectives } from './services/aiService'
import './index.css'

const ANALYSIS_STEPS = [
  { text: "Decoding Semantic Stance...", icon: <Search size={18} /> },
  { text: "Mapping Cognitve Bias Vectors...", icon: <Cpu size={18} /> },
  { text: "Neutralizing Anchoring Points...", icon: <ShieldCheck size={18} /> },
  { text: "Synthesizing Logical Counter-Frames...", icon: <Zap size={18} /> },
  { text: "Finalizing Respectful Perspective Swap...", icon: <Sparkles size={18} /> }
]

function App() {
  const [opinionA, setOpinionA] = useState('')
  const [opinionB, setOpinionB] = useState('')
  const [results, setResults] = useState(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [loadingStep, setLoadingStep] = useState(0)
  const [copiedA, setCopiedA] = useState(false)
  const [copiedB, setCopiedB] = useState(false)
  const [error, setError] = useState(null)

  // Load persistence
  useEffect(() => {
    const savedA = localStorage.getItem('perspective_a')
    const savedB = localStorage.getItem('perspective_b')
    if (savedA) setOpinionA(savedA)
    if (savedB) setOpinionB(savedB)
  }, [])

  // Save persistence
  useEffect(() => {
    localStorage.setItem('perspective_a', opinionA)
    localStorage.setItem('perspective_b', opinionB)
  }, [opinionA, opinionB])

  const copyToClipboard = async (text, setter) => {
    await navigator.clipboard.writeText(text)
    setter(true)
    setTimeout(() => setter(false), 2000)
  }

  const shareOnX = (text) => {
    const tweetText = encodeURIComponent(`Reframing viewpoints with PerspectiveAI:\n\n"${text.substring(0, 100)}..."\n\nBridging ideological divides. 🚀 #AI #PerspectiveAI`);
    window.open(`https://twitter.com/intent/tweet?text=${tweetText}`, '_blank');
  }

  const handleSwap = async () => {
    if (!opinionA || !opinionB) return

    setIsAnalyzing(true)
    setResults(null)
    setLoadingStep(0)
    setCopiedA(false)
    setCopiedB(false)
    setError(null)

    try {
      // Start animation sequence in parallel
      const animationPromise = (async () => {
        for (let i = 0; i < ANALYSIS_STEPS.length; i++) {
          setLoadingStep(i)
          await new Promise(resolve => setTimeout(resolve, 800))
        }
      })();

      const parsedResults = await analyzePerspectives(opinionA, opinionB);

      await animationPromise;
      setResults(parsedResults);
    } catch (err) {
      console.error("AI Error:", err);
      setError(err.message || "An unexpected error occurred with the AI engine.");
    } finally {
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="container">
      <div className="mesh-bg" />

      <header>
        <motion.div
          className="header-badge"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Perspective Engine v2.5 [LIVE AI]
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          PerspectiveAI
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
        >
          Bridging ideological divides by reframing arguments through opposing lenses.
        </motion.p>
      </header>

      <div className="input-section">
        <motion.div
          className="input-card glass float"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, type: "spring" }}
        >
          <div className="input-header">
            <MessageSquare size={20} color="var(--primary)" />
            <span>Opinion A</span>
          </div>
          <textarea
            className="perspective-textarea"
            placeholder="Describe the first viewpoint in detail..."
            value={opinionA}
            onChange={(e) => setOpinionA(e.target.value)}
          />
        </motion.div>

        <motion.div
          className="input-card glass float"
          style={{ animationDelay: '1s' }}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, type: "spring" }}
        >
          <div className="input-header">
            <MessageSquare size={20} color="var(--secondary)" />
            <span>Opinion B</span>
          </div>
          <textarea
            className="perspective-textarea"
            placeholder="Describe the contrasting viewpoint..."
            value={opinionB}
            onChange={(e) => setOpinionB(e.target.value)}
          />
        </motion.div>
      </div>

      <div className="swap-container">
        <motion.button
          className="swap-button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSwap}
          disabled={isAnalyzing || !opinionA || !opinionB}
        >
          {isAnalyzing ? (
            <>
              <RotateCcw className="animate-spin" size={20} />
              Analyzing viewpoints...
            </>
          ) : (
            <>
              <Sparkles size={20} />
              Swap Perspective
            </>
          )}
        </motion.button>
      </div>

      <AnimatePresence mode="wait">
        {error && (
          <motion.div
            className="error-message glass"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            style={{
              color: '#ef4444',
              padding: '1.25rem',
              borderRadius: '1.5rem',
              textAlign: 'center',
              marginBottom: '2rem',
              border: '1px solid rgba(239, 68, 68, 0.2)',
              maxWidth: '600px',
              margin: '0 auto 2rem'
            }}
          >
            <AlertTriangle size={18} style={{ marginRight: '8px', verticalAlign: 'middle' }} />
            {error}
          </motion.div>
        )}
        {isAnalyzing && (
          <motion.div
            className="agentic-loader glass"
            style={{ padding: '2rem', borderRadius: '2rem', maxWidth: '400px', margin: '2rem auto' }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <div className="loading-bar-container">
              <motion.div
                className="loading-bar-progress"
                initial={{ width: "0%" }}
                animate={{ width: `${((loadingStep + 1) / ANALYSIS_STEPS.length) * 100}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <motion.div
              key={loadingStep}
              className="loading-status-text"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              style={{ display: 'flex', alignItems: 'center', gap: '10px' }}
            >
              {ANALYSIS_STEPS[loadingStep].icon}
              {ANALYSIS_STEPS[loadingStep].text}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {results && (
          <motion.div
            className="results-grid"
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.3 }
              }
            }}
          >
            <motion.div
              className="result-card glass"
              variants={{
                hidden: { opacity: 0, y: 60, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 }
              }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0 }}>Opinion A — Opposite View</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    className="icon-btn"
                    onClick={() => copyToClipboard(results.A_opposite, setCopiedA)}
                    title="Copy Rewrite"
                  >
                    {copiedA ? <Check size={18} color="#10b981" /> : <Clipboard size={18} />}
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => shareOnX(results.A_opposite)}
                    title="Share on X"
                  >
                    <Twitter size={18} />
                  </button>
                </div>
              </div>
              <div className="analysis-section">
                <div>
                  <div className="analysis-label">Opposite Perspective Rewrite</div>
                  <p className="analysis-content">{results.A_opposite}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div className="bias-pill">
                    <AlertTriangle size={14} />
                    {results.A_bias}
                  </div>
                  <div className="value-pill">
                    <Heart size={14} />
                    {results.A_concern}
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              className="result-card glass"
              variants={{
                hidden: { opacity: 0, y: 60, scale: 0.9 },
                visible: { opacity: 1, y: 0, scale: 1 }
              }}
              transition={{ type: "spring", damping: 20 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                <h3 style={{ margin: 0 }}>Opinion B — Opposite View</h3>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    className="icon-btn"
                    onClick={() => copyToClipboard(results.B_opposite, setCopiedB)}
                    title="Copy Rewrite"
                  >
                    {copiedB ? <Check size={18} color="#10b981" /> : <Clipboard size={18} />}
                  </button>
                  <button
                    className="icon-btn"
                    onClick={() => shareOnX(results.B_opposite)}
                    title="Share on X"
                  >
                    <Twitter size={18} />
                  </button>
                </div>
              </div>
              <div className="analysis-section">
                <div>
                  <div className="analysis-label">Opposite Perspective Rewrite</div>
                  <p className="analysis-content">{results.B_opposite}</p>
                </div>
                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                  <div className="bias-pill">
                    <AlertTriangle size={14} />
                    {results.B_bias}
                  </div>
                  <div className="value-pill">
                    <Heart size={14} />
                    {results.B_concern}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default App
