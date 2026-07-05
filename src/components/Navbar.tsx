import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { Menu, X, ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const navLinks = [
  { name: 'About', href: '/about' },
  { name: 'Programs', href: '/programs' },
  { name: 'Learning Coverage', href: '/learning-coverage' },
  { name: 'Results', href: '/results' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navigateTo = (href: string) => {
    setMobileMenuOpen(false)
    navigate(href)
  }

  return (
    <>
      <header
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 100,
          display: 'flex',
          justifyContent: 'center',
          padding: scrolled ? '12px 24px' : '20px 24px',
          transition: 'padding 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            width: '100%',
            maxWidth: 1100,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            background: scrolled
              ? 'rgba(255, 255, 255, 0.72)'
              : 'rgba(255, 255, 255, 0.60)',
            backdropFilter: 'blur(28px) saturate(1.4)',
            WebkitBackdropFilter: 'blur(28px) saturate(1.4)',
            border: '1px solid rgba(255, 255, 255, 0.5)',
            boxShadow: scrolled
              ? '0 8px 32px rgba(0, 0, 0, 0.06), 0 1px 4px rgba(0, 0, 0, 0.02)'
              : '0 4px 24px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.02)',
            borderRadius: 20,
            padding: scrolled ? '10px 12px 10px 24px' : '12px 16px 12px 28px',
            transition: 'all 0.5s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              navigate('/')
            }}
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 18,
              fontWeight: 700,
              color: '#0A0F1E',
              letterSpacing: '-0.02em',
              display: 'flex',
              alignItems: 'center',
              lineHeight: 1,
              cursor: 'pointer',
              textDecoration: 'none',
              whiteSpace: 'nowrap',
            }}
          >
            Kiran Kumar{' '}
            <span style={{ color: '#6B7280', fontWeight: 500, marginLeft: 6 }}>
              Mathematics
            </span>
          </a>

          <nav
            className="desktop-nav"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 28,
              marginLeft: 24,
            }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault()
                  navigateTo(link.href)
                }}
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 13.5,
                  fontWeight: 500,
                  color: '#4B5563',
                  textDecoration: 'none',
                  transition: 'color 0.2s',
                  letterSpacing: '-0.01em',
                  padding: '4px 0',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = '#2563EB')}
                onMouseLeave={(e) => (e.currentTarget.style.color = '#4B5563')}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <a
              href="/booking"
              onClick={(e) => {
                e.preventDefault()
                navigateTo('/booking')
              }}
              className="desktop-nav"
              style={{
                background: 'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                color: '#fff',
                fontFamily: 'var(--font-ui)',
                fontSize: 13,
                fontWeight: 600,
                padding: '9px 20px',
                borderRadius: 12,
                textDecoration: 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                transition: 'all 0.25s cubic-bezier(0.22, 1, 0.36, 1)',
                letterSpacing: '-0.01em',
                whiteSpace: 'nowrap',
                boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-1px)'
                e.currentTarget.style.boxShadow = '0 6px 16px rgba(37,99,235,0.3)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = ''
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(37,99,235,0.2)'
              }}
            >
              Book Trial
              <ArrowRight size={13} />
            </a>
            <button
              className="mobile-nav-toggle"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open menu"
              style={{
                background: 'rgba(0,0,0,0.04)',
                border: 'none',
                cursor: 'pointer',
                display: 'none',
                padding: 8,
                color: '#0A0F1E',
                borderRadius: 10,
              }}
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                position: 'fixed',
                inset: 0,
                background: 'rgba(0,0,0,0.15)',
                backdropFilter: 'blur(8px)',
                zIndex: 101,
              }}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              style={{
                position: 'fixed',
                top: 0,
                right: 0,
                bottom: 0,
                width: '85%',
                maxWidth: 400,
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(24px)',
                zIndex: 102,
                boxShadow: '-20px 0 40px rgba(0,0,0,0.08)',
                padding: '28px 24px',
                display: 'flex',
                flexDirection: 'column',
                borderLeft: '1px solid rgba(255,255,255,0.5)',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 32 }}>
                <button
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close menu"
                  style={{
                    background: 'rgba(0,0,0,0.04)',
                    border: 'none',
                    borderRadius: 10,
                    width: 38,
                    height: 38,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    color: '#4B5563',
                  }}
                >
                  <X size={18} />
                </button>
              </div>

              <nav style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault()
                      navigateTo(link.href)
                    }}
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: 24,
                      fontWeight: 600,
                      color: '#0A0F1E',
                      textDecoration: 'none',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {link.name}
                  </a>
                ))}
              </nav>

              <div style={{ marginTop: 'auto' }}>
                <a
                  href="/booking"
                  onClick={(e) => {
                    e.preventDefault()
                    navigateTo('/booking')
                  }}
                  style={{
                    background: 'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                    color: '#fff',
                    fontFamily: 'var(--font-ui)',
                    fontSize: 15,
                    fontWeight: 600,
                    padding: '14px 24px',
                    borderRadius: 14,
                    textDecoration: 'none',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    width: '100%',
                    letterSpacing: '-0.01em',
                    boxShadow: '0 4px 12px rgba(37,99,235,0.2)',
                  }}
                >
                  Book Free Trial
                  <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-nav-toggle { display: flex !important; }
        }
      `}</style>
    </>
  )
}
