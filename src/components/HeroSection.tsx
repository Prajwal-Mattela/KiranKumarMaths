import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ChevronDown } from 'lucide-react'

const TOTAL_FRAMES = 151
const FRAMES_DIR = '/scroll pics/'
const EAGER_FRAMES = 5
const SCROLL_MULTIPLIER = 1.6

function getFrameUrl(index: number): string {
  const num = String(index + 1).padStart(3, '0')
  const webp = `${FRAMES_DIR}ezgif-frame-${num}.webp`
  const jpg = `${FRAMES_DIR}ezgif-frame-${num}.jpg`
  return webp
}

function getJpgFallbackUrl(index: number): string {
  const num = String(index + 1).padStart(3, '0')
  return `${FRAMES_DIR}ezgif-frame-${num}.jpg`
}

const frameCache: (HTMLImageElement | null)[] = new Array(TOTAL_FRAMES).fill(null)

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const imagesRef = useRef<(HTMLImageElement | null)[]>(frameCache)
  const currentFrameRef = useRef(0)
  const animFrameRef = useRef<number>(0)
  const [loadProgress, setLoadProgress] = useState(0)
  const [isReady, setIsReady] = useState(false)

  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  })
  
  const heroScrollRange = typeof window !== 'undefined'
    ? window.innerHeight * SCROLL_MULTIPLIER
    : 2000

  const frameProgress = useTransform(scrollYProgress, [0, 1], [0, TOTAL_FRAMES - 1])
  const scrollIndicatorOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0])
  const contentOpacity = useTransform(
    scrollYProgress,
    [0.3, 0.7],
    [1, 0]
  )

  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = imagesRef.current[frameIndex]
    if (!img || !img.complete || !img.naturalWidth) return

    const { width, height } = canvas
    ctx.clearRect(0, 0, width, height)

    const imgAspect = img.naturalWidth / img.naturalHeight
    const canvasAspect = width / height
    let drawW, drawH, drawX, drawY

    if (imgAspect > canvasAspect) {
      drawH = height
      drawW = height * imgAspect
      drawX = (width - drawW) / 2
      drawY = 0
    } else {
      drawW = width
      drawH = width / imgAspect
      drawX = 0
      drawY = (height - drawH) / 2
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH)
  }, [])

  useEffect(() => {
    let target = 0

    const unsub = frameProgress.on('change', (v) => {
      target = Math.max(0, Math.min(TOTAL_FRAMES - 1, v))
    })

    let lastFrame = -1
    let isHidden = false

    const handleVisibility = () => {
      isHidden = document.hidden
    }
    document.addEventListener('visibilitychange', handleVisibility)

    const tick = () => {
      if (isHidden) {
        animFrameRef.current = requestAnimationFrame(tick)
        return
      }

      const current = currentFrameRef.current
      const diff = target - current
      if (Math.abs(diff) > 0.3) {
        currentFrameRef.current = current + diff * 0.16
      } else {
        currentFrameRef.current = target
      }

      const frameIndex = Math.round(currentFrameRef.current)
      if (frameIndex !== lastFrame) {
        drawFrame(frameIndex)
        lastFrame = frameIndex
      }

      animFrameRef.current = requestAnimationFrame(tick)
    }

    animFrameRef.current = requestAnimationFrame(tick)
    return () => {
      unsub()
      cancelAnimationFrame(animFrameRef.current)
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [frameProgress, drawFrame])

  useEffect(() => {
    const resize = () => {
      const canvas = canvasRef.current
      if (!canvas) return
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      drawFrame(Math.round(currentFrameRef.current))
    }
    resize()
    window.addEventListener('resize', resize, { passive: true })
    return () => window.removeEventListener('resize', resize)
  }, [drawFrame])

  useEffect(() => {
    let loadedCount = 0
    let cancelled = false

    const onLoad = (i: number, img: HTMLImageElement) => {
      if (cancelled) return
      imagesRef.current[i] = img
      frameCache[i] = img
      loadedCount++
      setLoadProgress(Math.round((loadedCount / TOTAL_FRAMES) * 100))
      if (loadedCount >= EAGER_FRAMES && !isReady) setIsReady(true)
      if (i === 0) drawFrame(0)
    }

    const eagerLoads: HTMLImageElement[] = []
    for (let i = 0; i < EAGER_FRAMES; i++) {
      if (frameCache[i] && frameCache[i]!.complete) {
        imagesRef.current[i] = frameCache[i]
        loadedCount++
        if (loadedCount >= EAGER_FRAMES) setIsReady(true)
        if (i === 0) drawFrame(0)
        continue
      }
      const img = new Image()
      img.onload = () => onLoad(i, img)
      img.onerror = () => {
        const fallback = new Image()
        fallback.onload = () => onLoad(i, fallback)
        fallback.src = getJpgFallbackUrl(i)
      }
      img.src = getFrameUrl(i)
      eagerLoads.push(img)
    }

    const loadRest = async () => {
      for (let i = EAGER_FRAMES; i < TOTAL_FRAMES; i++) {
        if (cancelled) return
        if (frameCache[i] && frameCache[i]!.complete) {
          imagesRef.current[i] = frameCache[i]
          loadedCount++
          continue
        }
        const img = new Image()
        img.onload = () => onLoad(i, img)
        img.onerror = () => {
          const fallback = new Image()
          fallback.onload = () => onLoad(i, fallback)
          fallback.src = getJpgFallbackUrl(i)
        }
        img.src = getFrameUrl(i)

        if ((i + 1) % 8 === 0) {
          await new Promise<void>((r) => {
            if ('requestIdleCallback' in window) {
              ;(window as unknown as {
                requestIdleCallback: (cb: () => void, opts: { timeout: number }) => void
              }).requestIdleCallback(() => r(), { timeout: 150 })
            } else {
              setTimeout(r, 8)
            }
          })
        }
      }
    }

    const restPromise = loadRest()

    return () => {
      cancelled = true
      eagerLoads.forEach((img) => { img.src = '' })
    }
  }, [drawFrame])

  return (
    <header
      ref={containerRef}
      id="hero"
      style={{
        position: 'relative',
        height: `${heroScrollRange + window.innerHeight}px`,
      }}
    >
      <div
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          zIndex: 1,
          background: '#FFFFFF',
          overflow: 'hidden',
        }}
      >
        <canvas
          ref={canvasRef}
          style={{ width: '100%', height: '100%', display: 'block' }}
        />

        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(to bottom, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.15) 30%, rgba(255,255,255,0.15) 70%, rgba(255,255,255,0.85) 100%)',
            pointerEvents: 'none',
          }}
        />

        {!isReady && (
          <div
            style={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              zIndex: 20,
              background: 'rgba(255,255,255,0.96)',
            }}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              style={{ textAlign: 'center' }}
            >
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '2px solid #E9EBF0',
                  borderTop: '2px solid #2563EB',
                  animation: 'spin-slow 0.9s linear infinite',
                  margin: '0 auto 16px',
                }}
              />
              <div
                style={{
                  width: 100,
                  height: 2,
                  background: '#F0F2F6',
                  borderRadius: 2,
                  overflow: 'hidden',
                  margin: '0 auto',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    background: 'linear-gradient(90deg, #2563EB, #4338CA)',
                    width: `${loadProgress}%`,
                    borderRadius: 2,
                    transition: 'width 0.3s ease',
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}

        <motion.div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '80px 24px 100px',
            zIndex: 10,
            opacity: contentOpacity,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.3,
            }}
            className="hero-content-padding"
            style={{
              background: 'rgba(255,255,255,0.78)',
              backdropFilter: 'blur(16px) saturate(1.6)',
              WebkitBackdropFilter: 'blur(16px) saturate(1.6)',
              border: '1px solid rgba(255,255,255,0.90)',
              borderRadius: 28,
              padding: 'clamp(36px, 5vw, 56px) clamp(32px, 5vw, 60px)',
              maxWidth: 660,
              width: '100%',
              textAlign: 'center',
              boxShadow:
                '0 4px 60px rgba(0,0,0,0.05), 0 1px 20px rgba(0,0,0,0.03), inset 0 1px 0 rgba(255,255,255,1)',
            }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(42px, 6.5vw, 88px)',
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: '-0.04em',
                color: '#0A0F1E',
                marginBottom: 20,
              }}
            >
              Unlock Your
              <br />
              <span className="text-gradient">Mathematical</span>
              <br />
              Potential.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.55,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 'clamp(15px, 1.7vw, 17px)',
                color: '#374151',
                lineHeight: 1.75,
                maxWidth: 460,
                margin: '0 auto 32px',
              }}
            >
              Expert one-on-one tutoring that builds deep understanding, exam
              confidence, and lasting mathematical ability — from Grade 6
              through Intermediate.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.7,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hero-buttons-container"
              style={{
                display: 'flex',
                gap: 12,
                justifyContent: 'center',
                flexWrap: 'wrap',
                marginBottom: 28,
              }}
            >
              <a
                href="#booking"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById('booking')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '15px 30px',
                  background:
                    'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                  color: '#fff',
                  fontFamily: 'var(--font-ui)',
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: '-0.01em',
                  borderRadius: 100,
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow:
                    '0 6px 24px rgba(37,99,235,0.36), inset 0 1px 0 rgba(255,255,255,0.15)',
                  transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform =
                    'translateY(-2px)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 10px 32px rgba(37,99,235,0.44), inset 0 1px 0 rgba(255,255,255,0.15)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.transform = ''
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 6px 24px rgba(37,99,235,0.36), inset 0 1px 0 rgba(255,255,255,0.15)'
                }}
              >
                Book Free Trial
                <ArrowRight size={15} />
              </a>
              <a
                href="#programs"
                onClick={(e) => {
                  e.preventDefault()
                  document
                    .getElementById('programs')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '15px 28px',
                  background: 'rgba(37,99,235,0.06)',
                  color: '#2563EB',
                  fontFamily: 'var(--font-ui)',
                  fontSize: 15,
                  fontWeight: 600,
                  letterSpacing: '-0.01em',
                  borderRadius: 100,
                  border: '1.5px solid rgba(37,99,235,0.16)',
                  cursor: 'pointer',
                  transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    'rgba(37,99,235,0.10)'
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'rgba(37,99,235,0.28)'
                  ;(e.currentTarget as HTMLElement).style.transform =
                    'translateY(-2px)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    'rgba(37,99,235,0.06)'
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'rgba(37,99,235,0.16)'
                  ;(e.currentTarget as HTMLElement).style.transform = ''
                }}
              >
                Explore Programs
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.8,
                delay: 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                display: 'flex',
                gap: 20,
                justifyContent: 'center',
                flexWrap: 'wrap',
                borderTop: '1px solid rgba(0,0,0,0.06)',
                paddingTop: 20,
              }}
            >
              {[
                { value: '15+', label: 'Years' },
                { value: '500+', label: 'Students' },
                { value: '98%', label: 'Satisfaction' },
              ].map((item, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 20,
                      fontWeight: 800,
                      color: '#0A0F1E',
                      letterSpacing: '-0.03em',
                      lineHeight: 1,
                    }}
                  >
                    {item.value}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 11,
                      color: '#9CA3AF',
                      letterSpacing: '0.06em',
                      textTransform: 'uppercase',
                      marginTop: 3,
                    }}
                  >
                    {item.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div
          style={{
            position: 'absolute',
            bottom: 28,
            left: '50%',
            transform: 'translateX(-50%)',
            opacity: scrollIndicatorOpacity,
            zIndex: 10,
            textAlign: 'center',
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-ui)',
              fontSize: 10,
              color: '#9CA3AF',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 6,
            }}
          >
            Scroll
          </div>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{
              repeat: Infinity,
              duration: 1.8,
              ease: 'easeInOut',
            }}
            style={{ display: 'flex', justifyContent: 'center' }}
          >
            <ChevronDown size={16} color="#CBD5E1" />
          </motion.div>
        </motion.div>
      </div>
    </header>
  )
}
