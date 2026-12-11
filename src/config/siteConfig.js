// Centralized site configuration — change brand details, theme colors,
// hero video, or contact info here and the entire website updates automatically.

export const siteConfig = {
  brand: {
    name: 'NHBH — NIMS Heart & Brain Hospital',
    shortName: 'NHBH',
    fullName: 'NIMS Heart & Brain Hospital',
    unitOf: 'A Unit of NIMS University Rajasthan, Jaipur',
    logo: '/logo.webp',
    tagline: 'Advanced Cardiac, Neuro & Quaternary Care Centre',
    description:
      'Dedicated super-speciality centre for Interventional Cardiology, Cardiac Surgery, Neurology, Neurosurgery, and 24x7 Stroke & Trauma Care.',
    domain: 'https://www.nhbhhospital.com',
  },

  // Exact NHBH Logo Palette (#384090 Indigo + #E83038 Heart Red)
  theme: {
    primary: '#384090',
    primaryDark: '#22265E',
    primaryLight: '#4A53AD',
    accent: '#E83038',
    accentDark: '#C4222A',
    teal: '#0D9488',
    surface: '#F7F8FC',
    ink: '#0F172A',
    muted: '#475569',
  },

  contact: {
    emergencyPhone: '9116010477',
    emergencyTel: 'tel:+919116010477',
    opdPhone: '9116010477',
    opdTel: 'tel:+919116010477',
    whatsappNumber: '919116010477',
    whatsappMessage:
      'Hello NHBH (NIMS Heart & Brain Hospital), I would like to enquire about an appointment.',
    email: 'info@nhbhhospital.com',
    instagramUrl:
      'https://www.instagram.com/nhbh_hospital?bqrl=MW83YmtpbWhzb2VoYQ%3D%3D&utm_source=qr',
    address:
      'B28, 29, Govind Marg, Raja Park, Jaipur, Jaipur Nagar Nigam Area, Rajasthan 302004',
    mapsUrl: 'https://maps.google.com/?cid=16043875573496643124',
    opdHours: 'Mon – Sat: 09:00 AM – 04:00 PM',
    emergencyHours: 'Open 24×7 (365 Days)',
  },

  hero: {
    videoUrl: '/videos/hero.mp4',
    fallbackVideoUrl: '/videos/hero.mov',
    posterUrl: '/images/hero-poster.png',
    badge: '24×7 STEMI Heart & Acute Stroke Command Centre',
    titleLine1: 'Precision Care for Every',
    titleHighlight: 'Heartbeat & Thought.',
    subtitle:
      'Rajasthan’s dedicated Heart & Brain Super-Speciality Institute — Bi-Plane Cath Labs, 3T Neuro-Navigation, Modular OTs & 24×7 Emergency Care.',
    primaryCta: 'Book Consultation',
    secondaryCta: 'Explore Specialities',
  },

  stats: [
    { value: '24×7', label: 'Heart & Stroke ER', sub: 'Door-to-Balloon < 30 mins' },
    { value: '350+', label: 'Dedicated Beds', sub: 'CCU, Neuro-ICU & Step-down' },
    { value: '60+', label: 'Super-Specialists', sub: 'OPD: 9:00 AM – 4:00 PM' },
    { value: 'NABH', label: 'Quality Accredited', sub: 'Global Patient Safety' },
  ],

  navLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about' },
    { label: 'Specialities', href: '/specialities' },
    { label: 'Health Packages', href: '/health-packages' },
    { label: 'Doctors', href: '/doctors' },
    { label: 'News', href: '/news' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact Us', href: '/contact-us' },
  ],
};

export function getWhatsAppUrl(customText) {
  const msg = encodeURIComponent(customText || siteConfig.contact.whatsappMessage);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${msg}`;
}
