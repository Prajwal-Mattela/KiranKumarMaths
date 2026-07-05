import { useRef, useState } from 'react'
import { motion, useInView } from 'motion/react'
import {
  Send,
  CheckCircle,
  AlertCircle,
  Calendar,
  User,
  Users,
  Clock,
} from 'lucide-react'
import { CONTACT } from '../lib/config'

const EASE = [0.22, 1, 0.36, 1] as const

const timeSlots = [
  'Morning (7am – 10am)',
  'Midday (10am – 1pm)',
  'Afternoon (2pm – 5pm)',
  'Evening (5pm – 8pm)',
]

const grades = [
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Intermediate 1st Year',
  'Intermediate 2nd Year',
  'Competitive Prep (JEE/EAMCET)',
]

interface FormData {
  studentName: string
  parentName: string
  grade: string
  phone: string
  preferredTime: string
}

interface ValidationErrors {
  studentName?: string
  parentName?: string
  grade?: string
  phone?: string
}

function validateForm(data: FormData): ValidationErrors {
  const errors: ValidationErrors = {}
  if (!data.studentName.trim()) errors.studentName = 'Required'
  if (!data.parentName.trim()) errors.parentName = 'Required'
  if (!data.grade) errors.grade = 'Please select a grade'
  if (!data.phone.trim()) errors.phone = 'Required'
  else if (!/^[\d\s\+\-\(\)]{8,15}$/.test(data.phone.trim()))
    errors.phone = 'Enter a valid phone number'
  return errors
}

export default function BookingSection() {
  const ref = useRef<HTMLElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px 0px' })

  const [formData, setFormData] = useState<FormData>({
    studentName: '',
    parentName: '',
    grade: '',
    phone: '',
    preferredTime: '',
  })

  const [status, setStatus] = useState<
    'idle' | 'submitting' | 'success' | 'error'
  >('idle')
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [focusedField, setFocusedField] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field as keyof ValidationErrors]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const validationErrors = validateForm(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    try {
      const response = await fetch(
        `${CONTACT.apiUrl}/api/book-trial`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        }
      )

      if (response.ok) {
        setStatus('success')
      } else {
        throw new Error('Backend failed')
      }
    } catch {
      try {
        const waUrl = CONTACT.whatsappUrl(
          CONTACT.bookingWhatsappMsg(formData)
        )
        window.open(waUrl, '_blank', 'noopener,noreferrer')
        setStatus('success')
      } catch {
        setStatus('error')
        setErrorMessage(
          'Something went wrong. Please call or WhatsApp directly.'
        )
      }
    }
  }

  const inputStyle = (field: string) => ({
    width: '100%',
    padding: '13px 16px',
    fontFamily: 'var(--font-body)',
    fontSize: 15,
    color: '#0A0F1E',
    background: errors[field as keyof ValidationErrors]
      ? 'rgba(239,68,68,0.02)'
      : '#fff',
    border: `1.5px solid ${
      errors[field as keyof ValidationErrors]
        ? '#EF4444'
        : focusedField === field
          ? '#2563EB'
          : 'var(--border-light)'
    }`,
    borderRadius: 12,
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box' as const,
    boxShadow:
      focusedField === field && !errors[field as keyof ValidationErrors]
        ? '0 0 0 3px rgba(37,99,235,0.08)'
        : errors[field as keyof ValidationErrors]
          ? '0 0 0 3px rgba(239,68,68,0.07)'
          : 'none',
  })

  const labelStyle = {
    display: 'block' as const,
    fontFamily: 'var(--font-ui)',
    fontSize: 12,
    fontWeight: 700,
    color: '#374151',
    marginBottom: 6,
    letterSpacing: '-0.005em',
  }

  const isSubmitting = status === 'submitting'

  return (
    <section
      ref={ref}
      id="booking"
      className="section-padding"
      style={{
        background: '#FFFFFF',
        padding: '128px 0',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.25fr',
            gap: 80,
            alignItems: 'center',
          }}
          className="booking-grid"
        >
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <div
              style={{
                fontFamily: 'var(--font-ui)',
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                color: '#2563EB',
                marginBottom: 16,
              }}
            >
              Free Trial
            </div>

            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(30px, 4vw, 50px)',
                fontWeight: 800,
                color: '#0A0F1E',
                lineHeight: 1.1,
                letterSpacing: '-0.04em',
                marginBottom: 20,
                marginTop: 4,
              }}
            >
              Experience a Free
              <br />
              <span className="text-gradient">Trial Session</span>
            </h2>

            <p
              style={{
                fontFamily: 'var(--font-body)',
                fontSize: 16,
                color: '#6B7280',
                lineHeight: 1.82,
                marginBottom: 36,
              }}
            >
              Book your child's first session with absolutely no commitment. See
              the difference personalized attention makes before deciding
              anything.
            </p>

            <div
              style={{
                background: '#F8F9FB',
                border: '1px solid var(--border-light)',
                borderRadius: 20,
                padding: 26,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  fontFamily: 'var(--font-ui)',
                  fontSize: 10,
                  fontWeight: 700,
                  color: '#9CA3AF',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                  marginBottom: 18,
                }}
              >
                Your free trial includes
              </div>

              {[
                { icon: Clock, text: '45-minute personalized session' },
                { icon: User, text: 'Student assessment & strength mapping' },
                { icon: Calendar, text: 'Customized learning plan overview' },
                { icon: Users, text: 'Parent consultation & Q&A' },
              ].map(({ icon: Icon, text }, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{
                    duration: 0.5,
                    delay: 0.4 + i * 0.08,
                    ease: EASE,
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    marginBottom: i < 3 ? 14 : 0,
                  }}
                >
                  <div
                    style={{
                      width: 30,
                      height: 30,
                      borderRadius: 8,
                      background: 'rgba(37,99,235,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Icon size={13} color="#2563EB" />
                  </div>
                  <span
                    style={{
                      fontFamily: 'var(--font-body)',
                      fontSize: 14,
                      color: '#374151',
                      lineHeight: 1.5,
                    }}
                  >
                    {text}
                  </span>
                </motion.div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '14px 16px',
                background: 'rgba(16,185,129,0.05)',
                border: '1px solid rgba(16,185,129,0.14)',
                borderRadius: 14,
                marginBottom: 20,
              }}
            >
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: '50%',
                  background: 'rgba(16,185,129,0.12)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <CheckCircle size={14} color="#059669" />
              </div>
              <div>
                <div
                  style={{
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13,
                    fontWeight: 700,
                    color: '#065F46',
                    letterSpacing: '-0.01em',
                  }}
                >
                  First session is always free
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    color: '#047857',
                    marginTop: 1,
                  }}
                >
                  No payment, no commitment required
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <a
                href={CONTACT.phoneHref}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '10px 18px',
                  background: '#fff',
                  border: '1.5px solid var(--border-light)',
                  borderRadius: 100,
                  fontFamily: 'var(--font-ui)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#374151',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                  boxShadow: 'var(--shadow-xs)',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    '#2563EB'
                  ;(e.currentTarget as HTMLElement).style.color = '#2563EB'
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 4px 12px rgba(37,99,235,0.12)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.borderColor =
                    'var(--border-light)'
                  ;(e.currentTarget as HTMLElement).style.color = '#374151'
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    'var(--shadow-xs)'
                }}
              >
                <svg
                  width="13"
                  height="13"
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
                  gap: 7,
                  padding: '10px 18px',
                  background: 'rgba(37,211,102,0.08)',
                  border: '1.5px solid rgba(37,211,102,0.22)',
                  borderRadius: 100,
                  fontFamily: 'var(--font-ui)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: '#15803d',
                  textDecoration: 'none',
                  transition: 'all 0.2s',
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    'rgba(37,211,102,0.14)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow =
                    '0 4px 12px rgba(37,211,102,0.16)'
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.background =
                    'rgba(37,211,102,0.08)'
                  ;(e.currentTarget as HTMLElement).style.boxShadow = 'none'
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
                WhatsApp
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE }}
          >
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: EASE }}
                style={{
                  background: '#fff',
                  border: '1px solid rgba(16,185,129,0.18)',
                  borderRadius: 24,
                  padding: '52px 40px',
                  textAlign: 'center',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.06)',
                }}
              >
                <div
                  style={{
                    width: 68,
                    height: 68,
                    borderRadius: '50%',
                    background: 'rgba(16,185,129,0.09)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                  }}
                >
                  <CheckCircle size={32} color="#10B981" />
                </div>
                <h3
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 28,
                    fontWeight: 800,
                    color: '#0A0F1E',
                    letterSpacing: '-0.03em',
                    marginBottom: 12,
                  }}
                >
                  You're all set!
                </h3>
                <p
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 15,
                    color: '#6B7280',
                    lineHeight: 1.75,
                    marginBottom: 28,
                  }}
                >
                  Thank you for booking a free trial session. Kiran Kumar will
                  reach out within 24 hours to confirm your session time.
                </p>
                <div
                  style={{
                    background: '#F8F9FB',
                    borderRadius: 12,
                    padding: '14px 20px',
                    fontFamily: 'var(--font-ui)',
                    fontSize: 13.5,
                    color: '#374151',
                    marginBottom: 20,
                  }}
                >
                  Or reach directly:{' '}
                  <strong>{CONTACT.phone}</strong>
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 10,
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
                      padding: '10px 20px',
                      background: '#fff',
                      border: '1.5px solid var(--border-light)',
                      borderRadius: 100,
                      fontFamily: 'var(--font-ui)',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#374151',
                      textDecoration: 'none',
                    }}
                  >
                    <svg
                      width="13"
                      height="13"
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
                      gap: 7,
                      padding: '10px 20px',
                      background: 'rgba(37,211,102,0.09)',
                      border: '1.5px solid rgba(37,211,102,0.22)',
                      borderRadius: 100,
                      fontFamily: 'var(--font-ui)',
                      fontSize: 13,
                      fontWeight: 600,
                      color: '#15803d',
                      textDecoration: 'none',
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
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                style={{
                  background: '#fff',
                  border: '1px solid var(--border-light)',
                  borderRadius: 24,
                  padding: '36px',
                  boxShadow:
                    '0 16px 56px rgba(0,0,0,0.06), 0 4px 16px rgba(0,0,0,0.03)',
                }}
                className="booking-form"
              >
                <div
                  style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 22,
                    fontWeight: 800,
                    color: '#0A0F1E',
                    marginBottom: 6,
                    letterSpacing: '-0.03em',
                  }}
                >
                  Reserve My Free Class
                </div>
                <div
                  style={{
                    fontFamily: 'var(--font-body)',
                    fontSize: 13.5,
                    color: '#9CA3AF',
                    marginBottom: 28,
                  }}
                >
                  Takes less than 60 seconds
                </div>

                {status === 'error' && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: 10,
                      padding: '12px 16px',
                      marginBottom: 20,
                      background: 'rgba(239,68,68,0.05)',
                      border: '1px solid rgba(239,68,68,0.18)',
                      borderRadius: 10,
                      color: '#DC2626',
                      fontFamily: 'var(--font-body)',
                      fontSize: 13.5,
                    }}
                  >
                    <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
                    {errorMessage}
                  </div>
                )}

                <div
                  className="booking-inputs-grid"
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: 14,
                    marginBottom: 14,
                  }}
                >
                  <div>
                    <label style={labelStyle} htmlFor="studentName">Student Name *</label>
                    <input
                      id="studentName"
                      type="text"
                      required
                      placeholder="Student's full name"
                      value={formData.studentName}
                      onChange={(e) =>
                        handleChange('studentName', e.target.value)
                      }
                      style={inputStyle('studentName')}
                      onFocus={() => setFocusedField('studentName')}
                      onBlur={() => setFocusedField('')}
                    />
                    {errors.studentName && (
                      <div
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 12,
                          color: '#EF4444',
                          marginTop: 4,
                        }}
                      >
                        {errors.studentName}
                      </div>
                    )}
                  </div>
                  <div>
                    <label style={labelStyle} htmlFor="parentName">Parent Name *</label>
                    <input
                      id="parentName"
                      type="text"
                      required
                      placeholder="Parent's full name"
                      value={formData.parentName}
                      onChange={(e) =>
                        handleChange('parentName', e.target.value)
                      }
                      style={inputStyle('parentName')}
                      onFocus={() => setFocusedField('parentName')}
                      onBlur={() => setFocusedField('')}
                    />
                    {errors.parentName && (
                      <div
                        style={{
                          fontFamily: 'var(--font-body)',
                          fontSize: 12,
                          color: '#EF4444',
                          marginTop: 4,
                        }}
                      >
                        {errors.parentName}
                      </div>
                    )}
                  </div>
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle} htmlFor="grade">Grade / Class *</label>
                  <select
                    id="grade"
                    required
                    value={formData.grade}
                    onChange={(e) => handleChange('grade', e.target.value)}
                    style={{ ...inputStyle('grade'), cursor: 'pointer' }}
                    onFocus={() => setFocusedField('grade')}
                    onBlur={() => setFocusedField('')}
                  >
                    <option value="">Select grade...</option>
                    {grades.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>
                  {errors.grade && (
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        color: '#EF4444',
                        marginTop: 4,
                      }}
                    >
                      {errors.grade}
                    </div>
                  )}
                </div>

                <div style={{ marginBottom: 14 }}>
                  <label style={labelStyle} htmlFor="phone">Phone Number *</label>
                  <input
                    id="phone"
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={formData.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    style={inputStyle('phone')}
                    onFocus={() => setFocusedField('phone')}
                    onBlur={() => setFocusedField('')}
                  />
                  {errors.phone && (
                    <div
                      style={{
                        fontFamily: 'var(--font-body)',
                        fontSize: 12,
                        color: '#EF4444',
                        marginTop: 4,
                      }}
                    >
                      {errors.phone}
                    </div>
                  )}
                </div>



                <div style={{ marginBottom: 28 }}>
                  <label style={labelStyle}>Preferred Time</label>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: 8,
                    }}
                  >
                    {timeSlots.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        aria-pressed={formData.preferredTime === slot}
                        onClick={() =>
                          handleChange(
                            'preferredTime',
                            formData.preferredTime === slot ? '' : slot
                          )
                        }
                        style={{
                          padding: '10px 12px',
                          borderRadius: 10,
                          fontFamily: 'var(--font-body)',
                          fontSize: 12,
                          cursor: 'pointer',
                          transition: 'all 0.18s',
                          background:
                            formData.preferredTime === slot
                              ? 'rgba(37,99,235,0.07)'
                              : '#F8F9FB',
                          border:
                            formData.preferredTime === slot
                              ? '1.5px solid #2563EB'
                              : '1px solid var(--border-light)',
                          color:
                            formData.preferredTime === slot
                              ? '#2563EB'
                              : '#6B7280',
                          fontWeight:
                            formData.preferredTime === slot ? 700 : 400,
                        }}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                    padding: '15px 28px',
                    background: isSubmitting
                      ? '#9CA3AF'
                      : 'linear-gradient(135deg, #2563EB 0%, #4338CA 100%)',
                    color: '#fff',
                    fontFamily: 'var(--font-ui)',
                    fontSize: 15,
                    fontWeight: 700,
                    letterSpacing: '-0.01em',
                    borderRadius: 100,
                    border: 'none',
                    cursor: isSubmitting ? 'not-allowed' : 'pointer',
                    boxShadow: isSubmitting
                      ? 'none'
                      : '0 6px 20px rgba(37,99,235,0.28)',
                    transition: 'all 0.28s ease',
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      ;(e.currentTarget as HTMLElement).style.transform =
                        'translateY(-2px)'
                      ;(e.currentTarget as HTMLElement).style.boxShadow =
                        '0 10px 28px rgba(37,99,235,0.38)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    ;(e.currentTarget as HTMLElement).style.transform = ''
                    ;(e.currentTarget as HTMLElement).style.boxShadow =
                      isSubmitting
                        ? 'none'
                        : '0 6px 20px rgba(37,99,235,0.28)'
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div
                        style={{
                          width: 16,
                          height: 16,
                          border: '2px solid rgba(255,255,255,0.4)',
                          borderTop: '2px solid #fff',
                          borderRadius: '50%',
                          animation: 'spin-slow 0.8s linear infinite',
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Reserve My Free Class
                      <Send size={15} />
                    </>
                  )}
                </button>

                <p
                  style={{
                    textAlign: 'center',
                    fontFamily: 'var(--font-body)',
                    fontSize: 12,
                    color: '#9CA3AF',
                    marginTop: 14,
                  }}
                >
                  No payment &middot; No commitment &middot; 100% free
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .booking-grid { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
        @media (max-width: 480px) {
          .booking-form { padding: 24px !important; }
          .booking-inputs-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
