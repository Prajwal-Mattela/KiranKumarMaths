import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const
const AUTO_ADVANCE_MS = 5500

const testimonials = [
  {
    name: 'Priya Reddy',
    relation: 'Parent — Class 10',
    rating: 5,
    text: 'My daughter was struggling with mathematics and losing confidence every day. After just 3 months with Kiran Kumar, she went from barely passing to scoring 92 in her board exam. The personalized attention and his patience with her questions made all the difference.',
    result: 'Score jumped from 52% to 92%',
    resultColor: '#10B981',
    initial: 'PR',
    color: '#2563EB',
  },
  {
    name: 'Arjun Kumar',
    relation: 'Student — Intermediate (MPC)',
    rating: 5,
    text: 'I was always scared of calculus and differential equations. Kiran Kumar broke everything down so clearly that I actually started enjoying mathematics. His way of explaining the "why" behind every formula changed how I think about problems entirely.',
    result: 'Calculus fear completely eliminated',
    resultColor: '#2563EB',
    initial: 'AK',
    color: '#4338CA',
  },
  {
    name: 'Sunita Sharma',
    relation: 'Parent — Class 8',
    rating: 5,
    text: 'What impressed me most was how Kiran Kumar identified exactly where my son was getting confused — it was like he had a diagnostic eye. Within weeks, my son was asking to do extra problems. The transformation in his attitude toward mathematics has been remarkable.',
    result: 'Changed attitude from fear to enthusiasm',
    resultColor: '#F59E0B',
    initial: 'SS',
    color: '#10B981',
  },
  {
    name: 'Ravi Teja',
    relation: 'Student — Class 9',
    rating: 5,
    text: 'Kiran Kumar is different from all the coaching institutes I tried before. He actually listens to where you are stuck and explains it in multiple ways until it clicks. The practice sessions before my exams were incredibly helpful. I topped my class in mathematics for the first time.',
    result: 'First class topper in Mathematics',
    resultColor: '#4338CA',
    initial: 'RT',
    color: '#F59E0B',
  },
  {
    name: 'Meena Patel',
    relation: 'Parent — Class 6 & 9',
    rating: 5,
    text: 'Both my children study with Kiran Kumar and I have seen remarkable improvement in both. He adapts his teaching style perfectly to each child\'s needs. My older child used to dread mathematics; now she explains problems to her younger sibling.',
    result: 'Both children now love Mathematics',
    resultColor: '#10B981',
    initial: 'MP',
    color: '#2563EB',
  },
]

export default function TestimonialsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [progress, setProgress] = useState(0)
  const progressRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(0)

  const goTo = (idx: number) => {
    setCurrent((idx + testimonials.length) % testimonials.length)
    setProgress(0)
    startTimeRef.current = performance.now()
  }

  const prev = () => goTo(current - 1)
  const next = () => goTo(current + 1)

  useEffect(() => {
    if (paused || !inView) {
      if (progressRef.current) cancelAnimationFrame(progressRef.current)
      return
    }

    startTimeRef.current = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTimeRef.current
      const pct = Math.min((elapsed / AUTO_ADVANCE_MS) * 100, 100)
      setProgress(pct)

      if (elapsed >= AUTO_ADVANCE_MS) {
        setCurrent((c) => (c + 1) % testimonials.length)
        setProgress(0)
        startTimeRef.current = performance.now()
      }

      progressRef.current = requestAnimationFrame(tick)
    }

    progressRef.current = requestAnimationFrame(tick)
    return () => {
      if (progressRef.current) cancelAnimationFrame(progressRef.current)
    }
  }, [current, paused, inView])

  const t = testimonials[current]

  return (
    <section
      ref={ref}
      id="testimonials"
      style={{
        background: '#F8F9FB',
        padding: '128px 0',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(30px, 4.5vw, 54px)',
              fontWeight: 800,
              color: '#0A0F1E',
              marginBottom: 16,
              lineHeight: 1.1,
              letterSpacing: '-0.04em',
            }}
          >
            Stories of{' '}
            <span className="text-gradient">transformation</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 17,
              color: '#6B7280',
              maxWidth: 480,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Real parents and students share how Kiran Kumar transformed their
            relationship with mathematics.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          style={{ maxWidth: 820, margin: '0 auto', position: 'relative' }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 28, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -28, scale: 0.98 }}
              transition={{ duration: 0.42, ease: EASE }}
              style={{
                background: '#fff',
                border: '1px solid var(--border-light)',
                borderRadius: 28,
                padding: 'clamp(32px, 5vw, 52px)',
                boxShadow:
                  '0 16px 56px rgba(0,0,0,0.08), 0 4px 16px rgba(0,0,0,0.04)',
                position: 'relative',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: 3,
                  background: `linear-gradient(90deg, ${t.color} 0%, ${t.color}80 100%)`,
                  borderRadius: '28px 28px 0 0',
                }}
              />

              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  background: `${t.color}10`,
                  border: `1px solid ${t.color}20`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginBottom: 24,
                }}
              >
                <Quote size={20} color={t.color} />
              </div>

              <div style={{ display: 'flex', gap: 3, marginBottom: 20 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={15} color="#F59E0B" fill="#F59E0B" />
                ))}
              </div>

              <p
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 'clamp(15px, 1.6vw, 17.5px)',
                  color: '#1F2937',
                  lineHeight: 1.82,
                  marginBottom: 28,
                  fontStyle: 'italic',
                }}
              >
                &ldquo;{t.text}&rdquo;
              </p>

              <div
                style={{
                  background: `${t.resultColor}0D`,
                  border: `1px solid ${t.resultColor}28`,
                  borderRadius: 10,
                  padding: '7px 14px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  marginBottom: 28,
                }}
              >
                <div
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: '50%',
                    background: t.resultColor,
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 12.5,
                    fontWeight: 700,
                    color: t.resultColor,
                  }}
                >
                  {t.result}
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  paddingTop: 22,
                  borderTop: '1px solid var(--border-light)',
                }}
              >
                <div
                  style={{
                    width: 46,
                    height: 46,
                    borderRadius: '50%',
                    background: `linear-gradient(135deg, ${t.color} 0%, ${t.color}AA 100%)`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    boxShadow: `0 4px 12px ${t.color}30`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: 'var(--font-ui)',
                      fontSize: 14,
                      fontWeight: 700,
                      color: '#fff',
                    }}
                  >
                    {t.initial}
                  </span>
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-ui)',
                      fontSize: 15,
                      fontWeight: 700,
                      color: '#0A0F1E',
                      letterSpacing: '-0.01em',
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 13,
                      color: '#9CA3AF',
                      marginTop: 1,
                    }}
                  >
                    {t.relation}
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: 24,
              gap: 16,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 1 }}>
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  style={{
                    padding: 0,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    height: 8,
                    borderRadius: 100,
                    overflow: 'hidden',
                    transition: 'width 0.35s ease',
                    width: i === current ? 36 : 8,
                    position: 'relative',
                    flexShrink: 0,
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background:
                        i === current ? 'rgba(37,99,235,0.18)' : '#D1D5DB',
                      borderRadius: 100,
                    }}
                  />
                  {i === current && (
                    <div
                      style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        height: '100%',
                        width: `${progress}%`,
                        background: '#2563EB',
                        borderRadius: 100,
                        transition: 'width 0.1s linear',
                      }}
                    />
                  )}
                </button>
              ))}
            </div>

            <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
              <button
                onClick={prev}
                aria-label="Previous testimonial"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background: '#fff',
                  border: '1.5px solid var(--border-light)',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-xs)',
                  transition: 'all 0.25s',
                  color: '#374151',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget.style.borderColor) = '#2563EB'
                  ;(e.currentTarget.style.color) = '#2563EB'
                  ;(e.currentTarget.style.boxShadow) =
                    '0 4px 12px rgba(37,99,235,0.16)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget.style.borderColor) = 'var(--border-light)'
                  ;(e.currentTarget.style.color) = '#374151'
                  ;(e.currentTarget.style.boxShadow) = 'var(--shadow-xs)'
                }}
              >
                <ChevronLeft size={17} />
              </button>
              <button
                onClick={next}
                aria-label="Next testimonial"
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '50%',
                  background:
                    'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                  border: 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: '0 4px 14px rgba(37,99,235,0.30)',
                  transition: 'all 0.25s',
                  color: '#fff',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget.style.transform) = 'scale(1.06)'
                  ;(e.currentTarget.style.boxShadow) =
                    '0 6px 20px rgba(37,99,235,0.40)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget.style.transform) = 'scale(1)'
                  ;(e.currentTarget.style.boxShadow) =
                    '0 4px 14px rgba(37,99,235,0.30)'
                }}
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
