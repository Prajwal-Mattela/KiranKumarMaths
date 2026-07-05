import { useRef } from 'react'
import { motion, useInView } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { CONTACT } from '../lib/config'

const EASE = [0.22, 1, 0.36, 1] as const

export default function FinalCTASection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  return (
    <section
      ref={ref}
      className="section-padding"
      style={{
        background: '#FFFFFF',
        padding: '140px 0',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'radial-gradient(circle, rgba(37,99,235,0.08) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          pointerEvents: 'none',
          opacity: 0.6,
        }}
      />

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 70% 80% at 50% 50%, rgba(255,255,255,1) 30%, rgba(255,255,255,0.70) 60%, transparent 100%)',
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative' }}>
        <div style={{ textAlign: 'center', maxWidth: 800, margin: '0 auto' }}>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(40px, 6.5vw, 84px)',
              fontWeight: 800,
              color: '#0A0F1E',
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
              marginBottom: 24,
            }}
          >
            Give Your Child the{' '}
            <span className="text-gradient">Confidence</span>
            <br />
            to Excel in Mathematics.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2, ease: EASE }}
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 'clamp(16px, 1.8vw, 19px)',
              color: '#6B7280',
              lineHeight: 1.7,
              maxWidth: 540,
              margin: '0 auto 44px',
            }}
          >
            Book a free trial session and experience the difference
            personalized learning can make. No risk. No commitment. Just
            results.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: EASE }}
            style={{
              display: 'flex',
              gap: 14,
              justifyContent: 'center',
              flexWrap: 'wrap',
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
                padding: '18px 38px',
                background:
                  'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                color: '#fff',
                fontFamily: 'var(--font-ui)',
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: '-0.01em',
                borderRadius: 100,
                border: 'none',
                cursor: 'pointer',
                boxShadow:
                  '0 8px 32px rgba(37,99,235,0.36), 0 2px 10px rgba(37,99,235,0.20), inset 0 1px 0 rgba(255,255,255,0.15)',
                transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.transform =
                  'translateY(-3px)'
                  ; (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 14px 42px rgba(37,99,235,0.44), 0 4px 16px rgba(37,99,235,0.26), inset 0 1px 0 rgba(255,255,255,0.15)'
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.transform = ''
                  ; (e.currentTarget as HTMLElement).style.boxShadow =
                    '0 8px 32px rgba(37,99,235,0.36), 0 2px 10px rgba(37,99,235,0.20), inset 0 1px 0 rgba(255,255,255,0.15)'
              }}
            >
              Book Free Trial
              <ArrowRight size={18} />
            </a>
            <a
              href={CONTACT.phoneHref}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '18px 36px',
                background: 'rgba(37,99,235,0.06)',
                color: '#2563EB',
                fontFamily: 'var(--font-ui)',
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                borderRadius: 100,
                border: '1.5px solid rgba(37,99,235,0.18)',
                cursor: 'pointer',
                transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.background =
                  'rgba(37,99,235,0.10)'
                  ; (e.currentTarget as HTMLElement).style.borderColor =
                    'rgba(37,99,235,0.30)'
                  ; (e.currentTarget as HTMLElement).style.transform =
                    'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.background =
                  'rgba(37,99,235,0.06)'
                  ; (e.currentTarget as HTMLElement).style.borderColor =
                    'rgba(37,99,235,0.18)'
                  ; (e.currentTarget as HTMLElement).style.transform = ''
              }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              Call Now
            </a>
            <a
              href={CONTACT.whatsappUrl(CONTACT.defaultWhatsappMsg)}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '18px 36px',
                background: 'rgba(37,211,102,0.08)',
                color: '#15803d',
                fontFamily: 'var(--font-ui)',
                fontSize: 17,
                fontWeight: 600,
                letterSpacing: '-0.01em',
                borderRadius: 100,
                border: '1.5px solid rgba(37,211,102,0.22)',
                cursor: 'pointer',
                transition: 'all 0.28s cubic-bezier(0.22,1,0.36,1)',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                ; (e.currentTarget as HTMLElement).style.background =
                  'rgba(37,211,102,0.14)'
                  ; (e.currentTarget as HTMLElement).style.transform =
                    'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                ; (e.currentTarget as HTMLElement).style.background =
                  'rgba(37,211,102,0.08)'
                  ; (e.currentTarget as HTMLElement).style.transform = ''
              }}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="#15803d"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              WhatsApp
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
