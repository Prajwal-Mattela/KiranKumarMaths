import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

const programs = [
  {
    title: 'Middle School Foundation',
    grades: 'Grades 6–8',
    description:
      'Build a rock-solid mathematical foundation. We focus on conceptual clarity in algebra, geometry, and arithmetic, ensuring students transition smoothly to higher-level mathematics without fear.',
  },
  {
    title: 'High School Mastery',
    grades: 'Grades 9–10',
    description:
      'Intensive preparation for board exams. We dissect complex theorems and advanced algebra, focusing on problem-solving strategies and time management for maximum board exam scores.',
  },
  {
    title: 'Advanced & Competitive',
    grades: 'Intermediate 1st & 2nd Year',
    description:
      'Rigorous training for JEE, EAMCET, and board exams. This program bridges the gap between theoretical knowledge and the advanced application required for competitive entrance examinations.',
  },
]

export default function ProgramsSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      ref={ref}
      id="programs"
      className="section-padding"
      style={{ padding: '120px 0', background: '#FAFAFA' }}
    >
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE }}
          style={{ marginBottom: 64 }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 4vw, 48px)',
              fontWeight: 800,
              color: '#0A0F1E',
              letterSpacing: '-0.04em',
            }}
          >
            Structured <span className="text-gradient">Programs</span>
          </h2>
        </motion.div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
          {programs.map((program, idx) => (
            <motion.article
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: idx * 0.15, ease: EASE }}
              style={{
                background: '#FFFFFF',
                borderRadius: 24,
                padding: '48px',
                border: '1px solid rgba(0,0,0,0.04)',
                boxShadow: '0 12px 40px rgba(0,0,0,0.02)',
                display: 'grid',
                gridTemplateColumns: '1fr 2fr',
                gap: 48,
                alignItems: 'start',
              }}
              className="program-card"
            >
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13,
                    fontWeight: 600,
                    color: '#2563EB',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: 12,
                  }}
                >
                  {program.grades}
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 28,
                    fontWeight: 700,
                    color: '#0A0F1E',
                    letterSpacing: '-0.02em',
                    lineHeight: 1.1,
                  }}
                >
                  {program.title}
                </h3>
              </div>
              <div>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 17,
                    color: '#4B5563',
                    lineHeight: 1.7,
                    maxWidth: 600,
                  }}
                >
                  {program.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .program-card {
            grid-template-columns: 1fr !important;
            gap: 24px !important;
            padding: 32px !important;
          }
        }
      `}</style>
    </section>
  )
}
