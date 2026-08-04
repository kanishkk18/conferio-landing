import { useEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// ── Config ────────────────────────────────────────────────────
const TOTAL_FRAMES = 589
const CDN_BASE = '/frames'
// Pad number to 6 digits: 1 → "000001"
const frameUrl = (n) =>
  `${CDN_BASE}/frame_${String(n).padStart(6, '0')}.webp`

const BATCH_1_END = 3
const BATCH_2_END = 250

// ── Service overlay data ──────────────────────────────────────
const SERVICES = [
  {
    frameStart: 170, frameEnd: 229,
    title: 'AI\nINTEGRATION',
    desc: 'Embed LLMs, vision, and retrieval into your stack with governance, observability, and graceful degradation when models or vendors change.',
    highlights: [
      'Production patterns: routing, caching, structured outputs, and human review gates.',
      'RAG and tools with eval sets, regression checks, and red-team prompts.',
      'Cost and latency dashboards tied to product surfaces, not just raw API bills.',
      'VPC, on-prem, or hybrid when data residency is non-negotiable.',
    ],
    color: '#00d4ff',
  },
  {
    frameStart: 330, frameEnd: 389,
    title: 'CUSTOM\nSOFTWARE',
    desc: 'Bespoke web platforms, internal consoles, and integrations that match your domain model — readable codebases your team can extend.',
    highlights: [
      'Domain-driven design workshops and thin vertical slices to de-risk scope.',
      'Typed APIs, contract tests, and CI that catches breaking changes early.',
      'Role-based access, audit logs, and export paths for compliance reviews.',
      'Handoff playbooks: runbooks, architecture notes, and onboarding sessions.',
    ],
    color: '#a855f7',
  },
  {
    frameStart: 390, frameEnd: 589,
    title: 'MOBILE\nAPPLICATIONS',
    desc: 'Ship polished iOS, Android, and cross-platform clients with offline-aware UX, push, and deep links into your existing backends.',
    highlights: [
      'Design systems that stay consistent across phone, tablet, and foldables.',
      'Secure storage for tokens and keys; biometrics where it improves UX.',
      'Release trains, staged rollouts, and crash analytics wired to your tools.',
      'App Store / Play compliance, accessibility passes, and performance budgets.',
    ],
    color: '#10b981',
  },
]

function getActiveService(frame) {
  return SERVICES.find(s => frame >= s.frameStart && frame <= s.frameEnd) || null
}

function serviceAlpha(frame, svc) {
  if (!svc) return 0
  const span = svc.frameEnd - svc.frameStart
  const local = frame - svc.frameStart
  const p = local / span
  if (p < 0.08) return p / 0.08
  if (p > 0.88) return (1 - p) / 0.12
  return 1
}

// ═════════════════════════════════════════════════════════════
export default function Preloader() {
  const canvasRef = useRef(null)
  const scrollContainerRef = useRef(null)

  const imagesRef = useRef(new Array(TOTAL_FRAMES + 1).fill(null))
  const loadedRef = useRef(new Array(TOTAL_FRAMES + 1).fill(false))
  const currentFrameRef = useRef(1)

  const [loadedCount, setLoadedCount] = useState(0)
  const [batch1Ready, setBatch1Ready] = useState(false)
  const [showLoader, setShowLoader] = useState(true)

  const [activeService, setActiveService] = useState(null)
  const [serviceAlphaVal, setServiceAlphaVal] = useState(0)

  const [progress, setProgress] = useState(0)
  const [showScrollHint, setShowScrollHint] = useState(true)
  const [currentFrame, setCurrentFrame] = useState(1)

  // ── Draw frame ────────────────────────────────────────────
  const drawFrame = useCallback((frameNum) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const img = imagesRef.current[frameNum]
    if (!img || !loadedRef.current[frameNum]) return

    const vw = window.innerWidth
    const vh = window.innerHeight
    if (canvas.width !== vw || canvas.height !== vh) {
      canvas.width = vw
      canvas.height = vh
    }

    const iw = img.naturalWidth || 1920
    const ih = img.naturalHeight || 1080
    const scale = Math.max(vw / iw, vh / ih)
    const dw = iw * scale
    const dh = ih * scale
    const dx = (vw - dw) / 2
    const dy = (vh - dh) / 2

    ctx.clearRect(0, 0, canvas.width, canvas.height)
    ctx.drawImage(img, dx, dy, dw, dh)
    currentFrameRef.current = frameNum
  }, [])

  // ── Preload single frame ──────────────────────────────────
  const preloadFrame = useCallback((n) => {
    return new Promise((resolve) => {
      if (loadedRef.current[n]) {
        resolve()
        return
      }
      const img = new Image()
      img.crossOrigin = 'anonymous'
      img.onload = () => {
        imagesRef.current[n] = img
        loadedRef.current[n] = true
        setLoadedCount(prev => prev + 1)
        resolve()
      }
      img.onerror = () => {
        loadedRef.current[n] = true // mark as done even if error
        resolve()
      }
      img.src = frameUrl(n)
      imagesRef.current[n] = img
    })
  }, [])

  // ── Preload range ───────────────────────────────────────────
  const preloadRange = useCallback((start, end) => {
    const promises = []
    for (let i = start; i <= end; i++) {
      promises.push(preloadFrame(i))
    }
    return Promise.all(promises)
  }, [preloadFrame])

  // ── Init: load frame 1 first, then batch 1 ────────────────
  useEffect(() => {
    const init = async () => {
      // Load frame 1 first (critical)
      await preloadFrame(1)
      drawFrame(1)

      // Then load rest of batch 1 (2-30)
      await preloadRange(2, BATCH_1_END)

      setBatch1Ready(true)
      setTimeout(() => setShowLoader(false), 400)

      // Background: batch 2 & 3
      preloadRange(BATCH_1_END + 1, BATCH_2_END)
        .then(() => preloadRange(BATCH_2_END + 1, TOTAL_FRAMES))
    }

    init()
  }, [preloadFrame, preloadRange, drawFrame])

  // ── GSAP ScrollTrigger ────────────────────────────────────
  useEffect(() => {
    if (!batch1Ready) return

    const ctx = gsap.context(() => {
      const state = { frame: 1 }

      ScrollTrigger.create({
        trigger: scrollContainerRef.current,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: (self) => {
          const raw = self.progress * (TOTAL_FRAMES - 1) + 1
          const frameNum = Math.round(Math.max(1, Math.min(TOTAL_FRAMES, raw)))

          if (frameNum !== currentFrameRef.current) {
            drawFrame(frameNum)
            setCurrentFrame(frameNum)
            setProgress(self.progress * 100)

            const svc = getActiveService(frameNum)
            const alpha = serviceAlpha(frameNum, svc)
            setServiceAlphaVal(alpha)
            setActiveService(svc)
          }

          if (self.progress > 0.02) setShowScrollHint(false)
        },
      })
    })

    return () => ctx.revert()
  }, [batch1Ready, drawFrame])

  // ── Resize handler ────────────────────────────────────────
  useEffect(() => {
    const onResize = () => drawFrame(currentFrameRef.current)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [drawFrame])

  // ── Render title chars ────────────────────────────────────
  const renderTitle = (title, color) => {
    if (!title) return null
    return title.split('\n').map((line, lineIdx) => (
      <div key={lineIdx} className="overflow-hidden">
        {line.split('').map((ch, i) => (
          <span
            key={i}
            className="char-animate font-display"
            style={{
              animationDelay: `${(lineIdx * line.length + i) * 28}ms`,
              color: lineIdx === 1 ? color : 'white',
              fontSize: 'clamp(52px, 7.5vw, 108px)',
              letterSpacing: '0.04em',
              lineHeight: 0.92,
            }}
          >
            {ch}
          </span>
        ))}
      </div>
    ))
  }

  const loaderPercent = Math.min(100, Math.round((loadedCount / TOTAL_FRAMES) * 100))

  return (
    <div style={{ background: '#04050f' }}>

      {/* ── Loader ── */}
      {showLoader && (
        <div
          className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8"
          style={{ background: '#04050f' }}
        >
          <div className="text-center">
            <div
              className="font-display tracking-widest"
              style={{
                fontSize: 'clamp(32px, 5vw, 58px)',
                background: 'linear-gradient(135deg, #00d4ff, #e040fb)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                letterSpacing: '0.22em',
              }}
            >
              UNVRS LABS
            </div>
            <div
              className="mt-2"
              style={{ fontFamily: 'Share Tech Mono', fontSize: 10, letterSpacing: '0.35em', color: 'rgba(255,255,255,0.3)' }}
            >
              CODING THE UNIVERSE
            </div>
          </div>

          <div className="w-80 max-w-xs">
            <div className="h-px bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full loader-fill rounded-full"
                style={{
                  width: `${loaderPercent}%`,
                  background: 'linear-gradient(90deg, #00d4ff, #e040fb)',
                }}
              />
            </div>
            <div className="flex justify-between mt-3">
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.25)', textTransform: 'uppercase' }}>
                Loading frames
              </span>
              <span style={{ fontFamily: 'Share Tech Mono', fontSize: 9, color: 'rgba(255,255,255,0.45)', letterSpacing: '0.1em' }}>
                {loaderPercent}%
              </span>
            </div>
          </div>

          <div style={{ fontFamily: 'Share Tech Mono', fontSize: 11, color: 'rgba(255,255,255,0.2)', letterSpacing: '0.18em' }}>
            {loadedCount} / {TOTAL_FRAMES}
          </div>
        </div>
      )}

      {/* ── Scroll container ── */}
      <div ref={scrollContainerRef} style={{ height: '600vh' }}>

        <div className="sticky top-0 w-screen h-screen overflow-hidden">

          {/* Canvas */}
          <canvas ref={canvasRef} id="cinematic-canvas" />

          {/* Overlays */}
          <div className="scanlines absolute inset-0 z-10" />
          <div className="vignette absolute inset-0 z-10" />

          {/* ── Top HUD ── */}
          <div className="absolute inset-0 pointer-events-none z-20">
            {/* Brand */}
            <div className="absolute top-8 left-10 pointer-events-auto">
              <div className="font-display" style={{ fontSize: 15, letterSpacing: '0.28em', color: 'white' }}>
                <span style={{ color: '#00d4ff' }}>UN</span>VRS <span style={{ color: '#e040fb' }}>LABS</span>
              </div>
              <div style={{ fontFamily: 'Share Tech Mono', fontSize: 8, letterSpacing: '0.32em', color: 'rgba(255,255,255,0.25)', marginTop: 3 }}>
                // COPYRIGHT © 2025
              </div>
            </div>

            {/* Nav */}
            <div className="absolute top-8 right-10 flex flex-col items-end gap-4 pointer-events-auto">
              {['HOME', 'MAGICAI', 'FOUNDATIONS', 'CONTACT', 'LOGIN'].map(item => (
                <a key={item} href="#" className="nav-link">{item}</a>
              ))}
            </div>

            {/* Frame counter */}
            <div
              className="absolute top-8 left-1/2 -translate-x-1/2"
              style={{ fontFamily: 'Share Tech Mono', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.18)' }}
            >
              {String(currentFrame).padStart(3, '0')} / {TOTAL_FRAMES}
            </div>
          </div>

          {/* ── Service Overlay ── */}
          {activeService && (
            <div
              className="absolute inset-0 z-30 pointer-events-none flex items-center"
              style={{ opacity: serviceAlphaVal }}
            >
              <div className="absolute left-10 bottom-16" style={{ maxWidth: 'min(520px, 48vw)' }}>
                {/* Dots */}
                <div className="flex flex-col gap-2 absolute -left-6 top-2">
                  {SERVICES.map((s, i) => (
                    <div
                      key={i}
                      className="rounded-full transition-all duration-300"
                      style={{
                        width: activeService?.color === s.color ? 6 : 4,
                        height: activeService?.color === s.color ? 6 : 4,
                        background: activeService?.color === s.color ? s.color : 'rgba(255,255,255,0.25)',
                      }}
                    />
                  ))}
                </div>

                {/* Title */}
                <div key={activeService.title} className="mb-3">
                  {renderTitle(activeService.title, activeService.color)}
                </div>

                {/* Accent line */}
                <div
                  key={activeService.title + '-line'}
                  className="accent-line h-px mb-4"
                  style={{ background: activeService.color }}
                />

                {/* Description */}
                <p
                  key={activeService.title + '-desc'}
                  className="desc-animate mb-5"
                  style={{
                    fontFamily: 'Share Tech Mono',
                    fontSize: 'clamp(12px, 1.1vw, 15px)',
                    lineHeight: 1.65,
                    color: 'rgba(255,255,255,0.72)',
                    maxWidth: 480,
                  }}
                >
                  {activeService.desc}
                </p>

                {/* Highlights */}
                <ul className="flex flex-col gap-2">
                  {activeService.highlights.map((h, i) => (
                    <li
                      key={activeService.title + '-h' + i}
                      className="highlight-item flex items-start gap-3"
                      style={{
                        animationDelay: `${300 + i * 80}ms`,
                        fontFamily: 'Share Tech Mono',
                        fontSize: 'clamp(10px, 0.9vw, 12px)',
                        color: 'rgba(255,255,255,0.48)',
                        lineHeight: 1.55,
                      }}
                    >
                      <span style={{ color: activeService.color, flexShrink: 0, marginTop: 2 }}>—</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* ── Bottom HUD ── */}
          <div className="absolute bottom-0 left-0 right-0 z-30 pointer-events-none">
            <div
              className="progress-bar h-px"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #00d4ff, #e040fb)',
              }}
            />

            {showScrollHint && (
              <div className="scroll-hint-arrow absolute left-1/2 bottom-8 flex flex-col items-center gap-2">
                <span style={{ fontFamily: 'Share Tech Mono', fontSize: 9, letterSpacing: '0.28em', color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase' }}>
                  Scroll to explore
                </span>
                <svg width="16" height="22" viewBox="0 0 16 22" fill="none">
                  <rect x="6" y="1" width="4" height="8" rx="2" stroke="rgba(255,255,255,0.4)" strokeWidth="1.2" />
                  <circle cx="8" cy="4" r="1.5" fill="rgba(255,255,255,0.6)">
                    <animate attributeName="cy" values="3;6;3" dur="1.4s" repeatCount="indefinite" />
                  </circle>
                  <path d="M4 16l4 5 4-5" stroke="rgba(255,255,255,0.3)" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
            )}

            <div
              className="absolute bottom-5 right-10"
              style={{ fontFamily: 'Share Tech Mono', fontSize: 9, letterSpacing: '0.22em', color: 'rgba(255,255,255,0.2)' }}
            >
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      </div>
  </div>
  )
}