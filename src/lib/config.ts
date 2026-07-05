export const CONTACT = {
  phone: import.meta.env.VITE_PHONE_NUMBER || '+91 9100684545',
  whatsapp: import.meta.env.VITE_WHATSAPP_NUMBER || '919100684545',
  apiUrl: import.meta.env.VITE_API_URL || 'http://localhost:3001',
  get phoneHref() {
    const cleaned = this.phone.replace(/[\s\-\(\)]/g, '')
    return `tel:${cleaned}`
  },
  whatsappUrl(msg: string) {
    return `https://wa.me/${this.whatsapp}?text=${encodeURIComponent(msg)}`
  },
  get defaultWhatsappMsg() {
    return "Hello Kiran Kumar! I'd like to book a free trial mathematics session."
  },
  bookingWhatsappMsg(data: {
    studentName: string
    parentName: string
    grade: string
    phone: string
    preferredTime?: string
  }) {
    return (
      `Hello Kiran Kumar! I'd like to book a free trial session.\n\n` +
      `*Student Name:* ${data.studentName}\n` +
      `*Parent Name:* ${data.parentName}\n` +
      `*Grade / Class:* ${data.grade}\n` +
      `*Phone:* ${data.phone}\n` +
      `*Preferred Time:* ${data.preferredTime || 'Flexible'}`
    )
  },
} as const
