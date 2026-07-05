import { CONTACT } from '../lib/config'
import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      style={{
        background: '#0A0F1E',
        padding: '64px 0 40px',
        color: '#fff',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            borderBottom: '1px solid rgba(255,255,255,0.1)',
            paddingBottom: 48,
            marginBottom: 32,
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 24,
              fontWeight: 700,
              letterSpacing: '-0.02em',
              marginBottom: 12,
            }}
          >
            Kiran Kumar{' '}
            <span style={{ color: '#9CA3AF', fontWeight: 500 }}>
              Mathematics
            </span>
          </div>
          <div
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: 13,
              color: '#6B7280',
              marginBottom: 24,
              textAlign: 'center',
            }}
          >
            {CONTACT.phone}
          </div>
          <div
            style={{
              display: 'flex',
              gap: 32,
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            <Link to="/about" style={linkStyle}>
              About
            </Link>
            <Link to="/programs" style={linkStyle}>
              Programs
            </Link>
            <Link to="/learning-coverage" style={linkStyle}>
              Learning Coverage
            </Link>
            <Link to="/results" style={linkStyle}>
              Results
            </Link>
            <Link to="/booking" style={linkStyle}>
              Book Trial
            </Link>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
            fontFamily: 'var(--font-body)',
            fontSize: 13,
            color: '#6B7280',
          }}
        >
          <div>
            &copy; {currentYear} Kiran Kumar Mathematics. All rights reserved.
          </div>
          <div style={{ display: 'flex', gap: 24 }}>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }}>
              Privacy Policy
            </span>
            <span style={{ cursor: 'pointer', transition: 'color 0.2s' }}>
              Terms of Service
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}

const linkStyle = {
  fontFamily: 'var(--font-ui)',
  fontSize: 14,
  fontWeight: 500,
  color: '#D1D5DB',
  textDecoration: 'none',
  transition: 'color 0.2s',
}
