import { useRef, useEffect, useState } from 'react'
import { motion, useInView, useMotionValue, useSpring } from 'motion/react'
import { TrendingUp } from 'lucide-react'

const EASE = [0.22, 1, 0.36, 1] as const

const stats = [
  {
    value: 500,
    suffix: '+',
    label: 'Students Taught',
    color: '#2563EB',
    bg: 'rgba(37,99,235,0.06)',
  },
  {
    value: 94,
    suffix: '%',
    label: 'Score Improvement Rate',
    color: '#10B981',
    bg: 'rgba(16,185,129,0.06)',
  },
  {
    value: 40,
    suffix: '+',
    label: 'Top Board Rankers',
    color: '#4338CA',
    bg: 'rgba(67,56,202,0.06)',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Parent Satisfaction',
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.06)',
  },
]

const improvements = [
  {
    label: 'Average grade improvement',
    from: 'C/D grade',
    to: 'A/A+ grade',
    percent: 85,
    color: '#2563EB',
  },
  {
    label: 'Exam confidence increase',
    from: 'Low confidence',
    to: 'High confidence',
    percent: 96,
    color: '#10B981',
  },
  {
    label: 'Concept clarity improvement',
    from: 'Rote learning',
    to: 'Deep understanding',
    percent: 92,
    color: '#4338CA',
  },
  {
    label: 'Problem-solving speed',
    from: 'Slow & unsure',
    to: 'Fast & accurate',
    percent: 78,
    color: '#F59E0B',
  },
]

function AnimatedNumber({
  value,
  suffix,
  color,
}: {
  value: number
  suffix: string
  color: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px 0px' })
  const motionVal = useMotionValue(0)
  const spring = useSpring(motionVal, { stiffness: 55, damping: 20 })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (inView) motionVal.set(value)
  }, [inView, value, motionVal])

  useEffect(() => {
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)))
    return unsub
  }, [spring])

  return (
    <span ref={ref} style={{ color }}>
      {display}
      {suffix}
    </span>
  )
}

export default function ResultsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      ref={ref}
      id="results"
      className="section-padding"
      style={{ background: '#FFFFFF', padding: '128px 0' }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 72 }}>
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
            Real students.{' '}
            <span className="text-gradient">Real results.</span>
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
            Numbers that reflect the consistent, measurable impact of
            personalized mathematics tutoring.
          </motion.p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 16,
            marginBottom: 60,
          }}
          className="stats-grid"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 32 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}
              whileHover={{ scale: 1.04, translateY: -3 }}
              style={{
                background: stat.bg,
                border: `1.5px solid ${stat.color}18`,
                borderRadius: 22,
                padding: '32px 24px',
                textAlign: 'center',
                boxShadow: 'none',
                transition: 'box-shadow 0.3s',
                cursor: 'default',
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.boxShadow = `0 12px 32px ${stat.color}18`)
              }
              onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'none')}
            >
              <div
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(34px, 4vw, 50px)',
                  fontWeight: 800,
                  letterSpacing: '-0.04em',
                  lineHeight: 1,
                  marginBottom: 8,
                }}
              >
                <AnimatedNumber
                  value={stat.value}
                  suffix={stat.suffix}
                  color={stat.color}
                />
              </div>
              <div
                style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: 13,
                  color: '#6B7280',
                  lineHeight: 1.4,
                }}
              >
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          style={{
            background: '#F8F9FB',
            border: '1.5px solid var(--border-light)',
            borderRadius: 26,
            padding: 'clamp(32px, 4vw, 52px)',
          }}
          className="improvements-card"
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              marginBottom: 36,
            }}
          >
            <div
              style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: 'rgba(37,99,235,0.10)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <TrendingUp size={18} color="#2563EB" />
            </div>
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 22,
                fontWeight: 800,
                color: '#0A0F1E',
                letterSpacing: '-0.03em',
              }}
            >
              Our Track Record
            </h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
            {improvements.map((item, i) => (
              <div key={i}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: 10,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontFamily: 'var(--font-ui)',
                        fontSize: 14,
                        fontWeight: 700,
                        color: '#0A0F1E',
                        marginBottom: 3,
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        color: '#9CA3AF',
                      }}
                    >
                      {item.from} → {item.to}
                    </div>
                  </div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 24,
                      fontWeight: 800,
                      color: item.color,
                      letterSpacing: '-0.04em',
                    }}
                  >
                    {item.percent}%
                  </div>
                </div>
                <div
                  style={{
                    height: 7,
                    background: 'rgba(0,0,0,0.06)',
                    borderRadius: 100,
                    overflow: 'hidden',
                  }}
                >
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${item.percent}%` } : {}}
                    transition={{
                      duration: 1.4,
                      delay: 0.7 + i * 0.14,
                      ease: EASE,
                    }}
                    style={{
                      height: '100%',
                      background: `linear-gradient(90deg, ${item.color} 0%, ${item.color}AA 100%)`,
                      borderRadius: 100,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
          .improvements-card { padding: 28px !important; }
        }
        @media (max-width: 480px) {
          .stats-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
