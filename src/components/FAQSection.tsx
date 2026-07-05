import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'motion/react'
import { Plus } from 'lucide-react'
import { CONTACT } from '../lib/config'

const EASE = [0.22, 1, 0.36, 1] as const

const faqs = [
  {
    question: 'What age groups and grades do you teach?',
    answer:
      'Kiran Kumar teaches students from Grade 6 through Intermediate (Class 12). This covers CBSE, ICSE, and State Board curricula, as well as competitive exam foundations for JEE and EAMCET.',
  },
  {
    question: 'How does the free trial session work?',
    answer:
      "The free trial is a full 45-minute personalized session where Kiran Kumar assesses your child's current understanding, identifies gaps, and explains his teaching approach. There is absolutely no payment or commitment required. After the session, you decide if you'd like to continue.",
  },
  {
    question: 'Are sessions conducted online or in-person?',
    answer:
      'Both options are available. In-person sessions can be arranged for students in the local area. Online sessions via Google Meet or Zoom are equally effective and preferred by many families. The learning experience is equally strong in both formats.',
  },
  {
    question: 'How quickly will my child see improvement?',
    answer:
      'Most students notice increased confidence and clarity within the first 2-3 sessions. Measurable grade improvement typically happens within 4-6 weeks of consistent learning. The timeline varies by student and starting level, but progress is always consistent.',
  },
  {
    question:
      "What makes Kiran Kumar's approach different from coaching institutes?",
    answer:
      'In coaching institutes, one teacher handles 30-50+ students. With Kiran Kumar, your child receives 100% personalized attention in every session. This means questions can be asked freely, weak areas are addressed immediately, and the pace is perfectly matched to your child\'s learning speed.',
  },
  {
    question: 'Can I change or cancel sessions?',
    answer:
      'Yes, sessions can be rescheduled with 24 hours notice at no charge. We understand that family schedules change, and we maintain full flexibility to ensure tutoring works around your life, not the other way around.',
  },
  {
    question: 'Do you provide study materials?',
    answer:
      "Yes, we provide comprehensive study materials including concept sheets, formula books, and curated practice problem sets aligned with your child's specific board curriculum.",
  },
  {
    question: 'How are parents kept informed about progress?',
    answer:
      'We provide regular WhatsApp updates after sessions, along with formal progress reports and scheduled parent consultations. You are always informed about what was covered, what needs attention, and how your child is progressing.',
  },
]

function FAQItem({
  faq,
  index,
}: {
  faq: (typeof faqs)[0]
  index: number
}) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px 0px' })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.05, ease: EASE }}
      style={{
        border: open
          ? '1.5px solid rgba(37,99,235,0.22)'
          : '1.5px solid var(--border-light)',
        borderLeft: open ? '3px solid #2563EB' : '3px solid transparent',
        borderRadius: 14,
        overflow: 'hidden',
        background: open ? 'rgba(37,99,235,0.015)' : '#fff',
        transition: 'all 0.3s ease',
        boxShadow: open ? '0 4px 16px rgba(37,99,235,0.06)' : 'var(--shadow-xs)',
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        style={{
          width: '100%',
          padding: '19px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          textAlign: 'left',
        }}
      >
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: 14.5,
            fontWeight: open ? 700 : 600,
            color: open ? '#0A0F1E' : '#1F2937',
            lineHeight: 1.5,
            letterSpacing: '-0.01em',
            transition: 'color 0.2s',
          }}
        >
          {faq.question}
        </span>

        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.28, ease: EASE }}
          style={{
            width: 26,
            height: 26,
            borderRadius: 7,
            background: open ? 'rgba(37,99,235,0.10)' : '#F0F2F6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            border: open
              ? '1px solid rgba(37,99,235,0.18)'
              : '1px solid var(--border-light)',
            transition: 'all 0.28s ease',
          }}
        >
          <Plus size={13} color={open ? '#2563EB' : '#6B7280'} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.38, ease: EASE }}
            style={{ overflow: 'hidden' }}
          >
            <div
              style={{
                padding: '0 22px 20px',
                fontFamily: 'var(--font-body)',
                fontSize: 14,
                color: '#4B5563',
                lineHeight: 1.82,
                borderTop: '1px solid rgba(37,99,235,0.10)',
                paddingTop: 14,
              }}
            >
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function FAQSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  const half = Math.ceil(faqs.length / 2)

  return (
    <section
      ref={ref}
      id="faq"
      className="section-padding"
      style={{ background: '#FFFFFF', padding: '128px 0' }}
    >
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 60 }}>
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
            Everything you need{' '}
            <span className="text-gradient">to know</span>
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
            }}
          >
            Still have questions? Reach out directly and we'll answer within a
            few hours.
          </motion.p>
        </div>

        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
          className="faq-grid"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqs.slice(0, half).map((faq, i) => (
              <FAQItem key={i} faq={faq} index={i} />
            ))}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {faqs.slice(half).map((faq, i) => (
              <FAQItem key={i + half} faq={faq} index={i + half} />
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.5, ease: EASE }}
          style={{
            textAlign: 'center',
            marginTop: 48,
            padding: '36px',
            background: '#F8F9FB',
            borderRadius: 22,
            border: '1.5px solid var(--border-light)',
          }}
        >
          <p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 16,
              color: '#6B7280',
              marginBottom: 20,
            }}
          >
            Have a question that's not answered here?
          </p>
          <div
            style={{
              display: 'flex',
              gap: 12,
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <a
              href={CONTACT.phoneHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '11px 22px',
                background:
                  'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                color: '#fff',
                fontFamily: 'var(--font-ui)',
                fontSize: 14,
                fontWeight: 600,
                borderRadius: 100,
                border: 'none',
                cursor: 'pointer',
                boxShadow:
                  '0 6px 20px rgba(37,99,235,0.28), inset 0 1px 0 rgba(255,255,255,0.15)',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.transform =
                  'translateY(-2px)'
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 10px 28px rgba(37,99,235,0.38)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.transform = ''
                ;(e.currentTarget as HTMLElement).style.boxShadow =
                  '0 6px 20px rgba(37,99,235,0.28)'
              }}
            >
              Call Now
            </a>
            <a
              href={CONTACT.whatsappUrl(
                "Hello Kiran Kumar! I have a question about your tutoring."
              )}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                padding: '11px 22px',
                background: 'rgba(37,211,102,0.08)',
                color: '#15803d',
                fontFamily: 'var(--font-ui)',
                fontSize: 14,
                fontWeight: 600,
                borderRadius: 100,
                border: '1.5px solid rgba(37,211,102,0.22)',
                cursor: 'pointer',
                transition: 'all 0.25s ease',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                ;(e.currentTarget as HTMLElement).style.background =
                  'rgba(37,211,102,0.14)'
                ;(e.currentTarget as HTMLElement).style.transform =
                  'translateY(-1px)'
              }}
              onMouseLeave={(e) => {
                ;(e.currentTarget as HTMLElement).style.background =
                  'rgba(37,211,102,0.08)'
                ;(e.currentTarget as HTMLElement).style.transform = ''
              }}
            >
              <svg
                width="13"
                height="13"
                viewBox="0 0 24 24"
                fill="#15803d"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .faq-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
