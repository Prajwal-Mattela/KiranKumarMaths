import { useRef } from 'react'
import { motion, useInView } from 'motion/react'

const EASE = [0.22, 1, 0.36, 1] as const

export default function AboutSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px 0px' })

  return (
    <section
      ref={ref}
      id="about"
      className="section-padding"
      style={{ padding: '160px 0', background: '#FFFFFF' }}
    >
      <div className="container" style={{ maxWidth: 980 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE }}
          style={{ textAlign: 'center' }}
        >
          <h2
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(32px, 5vw, 56px)',
              fontWeight: 800,
              color: '#0A0F1E',
              letterSpacing: '-0.04em',
              lineHeight: 1.1,
              marginBottom: 40,
            }}
          >
            Mathematics is not about memorization.
            <br />
            <span className="text-gradient">It is about understanding.</span>
          </h2>
        </motion.div>

        <div
          className="responsive-grid responsive-margin-top"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: 64,
            marginTop: 80,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                fontWeight: 700,
                color: '#0A0F1E',
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}
            >
              The Approach
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                color: '#4B5563',
                lineHeight: 1.7,
              }}
            >
              Under the guidance of Kiran Kumar, students discover the
              underlying logic of mathematics. By deconstructing complex
              problems into fundamental concepts, we replace rote memorization
              with true cognitive mastery.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
          >
            <h3
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 24,
                fontWeight: 700,
                color: '#0A0F1E',
                letterSpacing: '-0.02em',
                marginBottom: 16,
              }}
            >
              The Result
            </h3>
            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                color: '#4B5563',
                lineHeight: 1.7,
              }}
            >
              Students build unshakable confidence. Grades naturally improve,
              but more importantly, students develop analytical thinking skills
              that serve them in board exams, competitive entrance tests, and
              beyond.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
