import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { BookOpen, GraduationCap, Compass, Target, Brain, ArrowRight, Lightbulb, PenTool, CheckCircle, MessagesSquare, Clock, Map } from 'lucide-react'
import { CONTACT } from '../lib/config'

const EASE = [0.22, 1, 0.36, 1] as const

const academicLevels = [
  { level: 'Grade 6 to 10', desc: 'Building strong fundamental concepts' },
  { level: 'Grade 11 & 12', desc: 'Board exam mastery and advanced topics' },
  { level: 'Foundation Maths', desc: 'Bridging gaps for competitive exams' },
  { level: 'Engineering Maths', desc: 'University-level mathematical thinking' }
]

const curricula = [
  'CBSE', 'ICSE', 'State Boards', 'ISC', 'Entrance Foundations'
]

const learningExperience = [
  { icon: Target, title: 'One-to-One Sessions', desc: '100% personalized attention.' },
  { icon: MessagesSquare, title: 'Doubt Clarification', desc: 'Immediate resolution of queries.' },
  { icon: PenTool, title: 'Customized Practice', desc: 'Problems tailored to your level.' },
  { icon: BookOpen, title: 'Concept Revision', desc: 'Strengthening weak areas.' },
  { icon: CheckCircle, title: 'Exam Preparation', desc: 'Strategy and mock tests.' },
  { icon: Clock, title: 'Flexible Scheduling', desc: 'Learning at your pace.' }
]

const journeySteps = [
  { title: 'Foundation', desc: 'Identifying gaps and building basics.' },
  { title: 'Concept Building', desc: 'Deep understanding of mechanics.' },
  { title: 'Practice', desc: 'Applying concepts to varied problems.' },
  { title: 'Confidence', desc: 'Tackling complex challenges independently.' },
  { title: 'Exam Success', desc: 'Achieving target grades smoothly.' },
  { title: 'Long-Term Thinking', desc: 'Mathematical mindset for the future.' }
]

export default function LearningCoverageSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      ref={ref}
      id="coverage"
      className="section-padding"
      style={{
        background: '#F8F9FB',
        padding: '128px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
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
            Comprehensive{' '}
            <span className="text-gradient">Learning Coverage</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 17,
              color: '#6B7280',
              maxWidth: 580,
              margin: '0 auto',
              lineHeight: 1.7,
            }}
          >
            Guiding students across different academic backgrounds, syllabi, and learning styles with a unified, premium approach to mathematical thinking.
          </motion.p>
        </div>

        {/* Academic Levels & Curricula */}
        <div
          className="coverage-grid-2"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 24,
            marginBottom: 24,
          }}
        >
          {/* Academic Levels */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: EASE }}
            style={{
              background: '#fff',
              borderRadius: 32,
              padding: '48px 40px',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border-light)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 32 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: 'rgba(37,99,235,0.08)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <GraduationCap size={22} color="#2563EB" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: '#0A0F1E', letterSpacing: '-0.02em'
              }}>
                Academic Levels
              </h3>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {academicLevels.map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 16 }}>
                  <div style={{ width: 2, background: 'linear-gradient(to bottom, #2563EB, transparent)', borderRadius: 2 }} />
                  <div>
                    <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 700, color: '#1F2937' }}>
                      {item.level}
                    </div>
                    <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#6B7280', marginTop: 4 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Curricula */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3, ease: EASE }}
            style={{
              background: 'linear-gradient(145deg, #1E3A8A 0%, #2563EB 50%, #3730A3 100%)',
              borderRadius: 32,
              padding: '48px 40px',
              boxShadow: '0 24px 48px rgba(37,99,235,0.15)',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
             <div style={{
              position: 'absolute', top: -50, right: -50, width: 200, height: 200,
              background: 'radial-gradient(circle, rgba(255,255,255,0.1) 0%, transparent 70%)',
              pointerEvents: 'none'
            }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 36 }}>
              <div style={{
                width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Map size={22} color="#fff" />
              </div>
              <h3 style={{
                fontFamily: 'var(--font-display)', fontSize: 24, fontWeight: 700, color: '#fff', letterSpacing: '-0.02em'
              }}>
                Curricula Supported
              </h3>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              {curricula.map((curr, i) => (
                <div key={i} style={{
                  padding: '12px 24px',
                  background: 'rgba(255,255,255,0.1)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  borderRadius: 100,
                  fontFamily: 'var(--font-ui)',
                  fontSize: 15,
                  fontWeight: 600,
                  color: '#fff',
                  letterSpacing: '0.02em'
                }}>
                  {curr}
                </div>
              ))}
            </div>
            
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: 15, color: 'rgba(255,255,255,0.7)', marginTop: 32, lineHeight: 1.6
            }}>
              Whether preparing for board examinations or building foundations for competitive entrance tests, the approach adapts seamlessly to the syllabus requirements.
            </p>
          </motion.div>
        </div>

        {/* Teaching Philosophy & Learning Experience */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.4, ease: EASE }}
          style={{
            background: '#fff',
            borderRadius: 32,
            padding: '56px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 24,
          }}
        >
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto 56px' }}>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: 32, fontWeight: 800, color: '#0A0F1E', letterSpacing: '-0.03em', marginBottom: 16
            }}>
              The Learning Experience
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: 16, color: '#6B7280', lineHeight: 1.7
            }}>
              Every student learns differently. We focus on strong conceptual understanding and problem-solving over memorization, offering patient mentoring at an individual learning pace.
            </p>
          </div>

          <div
            className="experience-grid"
            style={{
              display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 32
            }}
          >
            {learningExperience.map((exp, i) => (
              <div key={i} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: '50%', background: 'rgba(37,99,235,0.05)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16
                }}>
                  <exp.icon size={20} color="#2563EB" strokeWidth={2.5} />
                </div>
                <div style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 700, color: '#0A0F1E', marginBottom: 6 }}>
                  {exp.title}
                </div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: '#6B7280', lineHeight: 1.5 }}>
                  {exp.desc}
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Academic Journey Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          style={{
            background: '#fff',
            borderRadius: 32,
            padding: '56px 40px',
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-light)',
            marginBottom: 64,
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 800, color: '#0A0F1E', letterSpacing: '-0.03em'
            }}>
              The Academic Journey
            </h3>
          </div>

          <div className="journey-timeline" style={{ position: 'relative', maxWidth: 800, margin: '0 auto' }}>
            <div className="timeline-line" style={{
              position: 'absolute', top: 0, bottom: 0, left: 24, width: 2, background: 'rgba(37,99,235,0.1)'
            }} />
            
            {journeySteps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.5 + i * 0.1, ease: EASE }}
                style={{
                  display: 'flex', gap: 24, marginBottom: i !== journeySteps.length - 1 ? 36 : 0, position: 'relative'
                }}
              >
                <div style={{
                  width: 50, height: 50, borderRadius: '50%', background: '#fff', border: '2px solid #2563EB',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, flexShrink: 0,
                  boxShadow: '0 4px 12px rgba(37,99,235,0.1)'
                }}>
                  <span style={{ fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 700, color: '#2563EB' }}>
                    0{i + 1}
                  </span>
                </div>
                <div style={{ paddingTop: 10 }}>
                  <div style={{ fontFamily: 'var(--font-ui)', fontSize: 18, fontWeight: 700, color: '#0A0F1E', marginBottom: 6 }}>
                    {step.title}
                  </div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 15, color: '#6B7280', lineHeight: 1.6 }}>
                    {step.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6, ease: EASE }}
          style={{
            textAlign: 'center',
            maxWidth: 600,
            margin: '0 auto',
          }}
        >
          <h3 style={{
            fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 800, color: '#0A0F1E', letterSpacing: '-0.03em', marginBottom: 16
          }}>
            Every Student's Journey Is Different.
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 17, color: '#6B7280', lineHeight: 1.7, marginBottom: 32
          }}>
            Whether you're in Grade 6, preparing for board examinations, or studying engineering mathematics, let's discuss the learning approach that's right for you.
          </p>
          
          <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
            <a
              href="#booking"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })
              }}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px',
                background: 'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)', color: '#fff',
                fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 700, borderRadius: 100, textDecoration: 'none',
                boxShadow: '0 8px 24px rgba(37,99,235,0.25)', transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-2px)'
                e.currentTarget.style.boxShadow = '0 12px 32px rgba(37,99,235,0.35)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = '0 8px 24px rgba(37,99,235,0.25)'
              }}
            >
              Book Free Trial
              <ArrowRight size={16} />
            </a>
            
            <a
              href={CONTACT.phoneHref}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8, padding: '16px 32px',
                background: 'rgba(37,99,235,0.05)', color: '#2563EB', border: '1.5px solid rgba(37,99,235,0.15)',
                fontFamily: 'var(--font-ui)', fontSize: 16, fontWeight: 600, borderRadius: 100, textDecoration: 'none',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = 'rgba(37,99,235,0.08)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = 'rgba(37,99,235,0.05)'
                e.currentTarget.style.transform = ''
              }}
            >
              Contact Kiran Kumar
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .coverage-grid-2 { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 768px) {
          .experience-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .experience-grid { grid-template-columns: 1fr !important; }
          .journey-timeline .timeline-line { left: 20px !important; }
        }
      `}</style>
    </section>
  )
}
