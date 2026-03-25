export type NavItem = {
  label: string
  href: string
}

export type AccentBadge = {
  text: string
  tone: 'blue' | 'cyan' | 'purple' | 'green'
}

export type Project = {
  name: string
  href: string
  type: string
  description: string
  tags: string[]
  icon: string
  previewLabel: string
  previewName: string
  previewBackground: string
  iconBackground: string
  gradientBar: string
}

export type Repo = {
  name: string
  href: string
  description: string
  language: string
  color: string
  pinned?: boolean
  stars?: number
}

export type SkillGroup = {
  group: string
  badges: Array<{ text: string; tone: 'sb-blue' | 'sb-cyan' | 'sb-purple' | 'sb-green' | 'sb-orange' | 'sb-pink' }>
}

export const navItems: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export const heroTechBadges = ['Laravel', 'Flutter', 'Vue.js', 'MySQL', 'Google Maps API', 'AR / WebAR', 'PHP', 'REST APIs']

export const aboutHighlights = [
  'Reservation Management Systems with analytics dashboards',
  'AI-powered applications using Google Maps & route intelligence',
  'Augmented Reality web and mobile applications (Flutter/Dart)',
  'Business & corporate landing pages for real clients',
  'Custom admin dashboards with role-based access control',
  'Full deployment pipeline - from dev to live production',
]

export const aboutBadges: AccentBadge[] = [
  { text: 'Laravel', tone: 'blue' },
  { text: 'Flutter', tone: 'cyan' },
  { text: 'Vue.js', tone: 'purple' },
  { text: 'PHP', tone: 'blue' },
  { text: 'MySQL', tone: 'green' },
  { text: 'REST APIs', tone: 'cyan' },
  { text: 'Google Cloud', tone: 'purple' },
]

export const projects: Project[] = [
  {
    name: 'Alberto Mansion Museum',
    href: 'https://albertomansionbinan.com',
    type: 'Reservation System',
    description:
      'Reservation and visitor management platform for a historical colonial landmark in Binan City, Laguna. Includes visitor feedback, gallery showcasing, event booking, and real-time satisfaction ratings.',
    tags: ['Laravel', 'Blade', 'MySQL', 'PHP', 'Bootstrap'],
    icon: '🏛️',
    previewLabel: 'BINAN MUSEUM',
    previewName: 'Alberto Mansion',
    previewBackground: 'linear-gradient(135deg,#1e1b4b,#312e81)',
    iconBackground: 'rgba(99,102,241,0.2)',
    gradientBar: 'linear-gradient(90deg,#6366f1,#818cf8,#a5b4fc)',
  },
  {
    name: 'Netsworks Inc.',
    href: 'https://netsworksinc.com',
    type: 'Corporate Website',
    description:
      'Professional corporate landing page for a technology company. Clean, modern design built to establish credibility, showcase services, and drive client engagement through structured content and CTA flows.',
    tags: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP'],
    icon: '🌐',
    previewLabel: 'CORPORATE LANDING',
    previewName: 'Netsworks Inc.',
    previewBackground: 'linear-gradient(135deg,#0c1a2e,#0f3460)',
    iconBackground: 'rgba(14,165,233,0.2)',
    gradientBar: 'linear-gradient(90deg,#0ea5e9,#38bdf8,#7dd3fc)',
  },
  {
    name: 'SaktoSpace - AR E-Commerce',
    href: 'https://saktospace.com',
    type: 'Augmented Reality',
    description:
      'Augmented reality e-commerce platform (FC Home Center) built with Flutter & Laravel. Lets customers visualize furniture and home products in their own space using AR technology before purchasing.',
    tags: ['Flutter', 'Dart', 'Laravel', 'ARKit/ARCore', 'Blade'],
    icon: '🥽',
    previewLabel: 'AR E-COMMERCE',
    previewName: 'SaktoSpace AR',
    previewBackground: 'linear-gradient(135deg,#0d0d1a,#1a0533)',
    iconBackground: 'rgba(139,92,246,0.2)',
    gradientBar: 'linear-gradient(90deg,#8b5cf6,#a78bfa,#c4b5fd)',
  },
  {
    name: 'SentriSafe - AI Safety Routing',
    href: 'https://sentrisafe.net',
    type: 'AI + Google Maps',
    description:
      'AI-driven safety navigation platform integrating Google Maps to provide intelligent, safety-aware route recommendations. Multi-language support (English, Thai, Myanmar, Arabic) for diverse international users.',
    tags: ['Flutter', 'Laravel', 'Google Maps API', 'AI/ML', 'i18n'],
    icon: '🗺️',
    previewLabel: 'AI SAFETY ROUTING',
    previewName: 'SentriSafe',
    previewBackground: 'linear-gradient(135deg,#022c22,#064e3b)',
    iconBackground: 'rgba(16,185,129,0.2)',
    gradientBar: 'linear-gradient(90deg,#10b981,#34d399,#6ee7b7)',
  },
  {
    name: 'Rowescroft Cafe',
    href: 'https://rowescroft.com',
    type: 'Business Landing Page',
    description:
      'Full-featured cafe landing page for a Calamba, Laguna coffee shop blending artisanal coffee with preserved floral arrangements. Includes menu showcase, event booking, gallery, team profiles, and contact form.',
    tags: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'PHP Mail'],
    icon: '☕',
    previewLabel: 'CAFE LANDING PAGE',
    previewName: 'Rowescroft Cafe',
    previewBackground: 'linear-gradient(135deg,#1c0a00,#3d1a00)',
    iconBackground: 'rgba(251,146,60,0.2)',
    gradientBar: 'linear-gradient(90deg,#f97316,#fb923c,#fdba74)',
  },
  {
    name: 'Madesan Home Builders',
    href: 'https://madesanbuilders.com',
    type: 'Business Landing Page',
    description:
      'Corporate landing page for Madesan Home Builders Inc., a licensed contractor in Silang, Cavite. Showcases architectural design, construction portfolio (10+ projects), financing assistance, and contact flow.',
    tags: ['HTML/CSS', 'JavaScript', 'Bootstrap', 'Contact Forms'],
    icon: '🏗️',
    previewLabel: 'CONSTRUCTION BUSINESS',
    previewName: 'Madesan Builders',
    previewBackground: 'linear-gradient(135deg,#1c1a00,#3d3400)',
    iconBackground: 'rgba(234,179,8,0.2)',
    gradientBar: 'linear-gradient(90deg,#eab308,#facc15,#fde047)',
  },
]

export const repos: Repo[] = [
  {
    name: 'SaktoSpace',
    href: 'https://github.com/Zarathustra09/SaktoSpace',
    description: 'Augmented Reality e-commerce mobile app. Visualize furniture in your space with AR before buying.',
    language: 'Dart',
    color: '#00B4AB',
    pinned: true,
  },
  {
    name: 'SaktoSpaceAPI',
    href: 'https://github.com/Zarathustra09/SaktoSpaceAPI',
    description: 'Laravel backend API powering the SaktoSpace AR e-commerce platform. RESTful endpoints for product management and AR assets.',
    language: 'Blade / Laravel',
    color: '#f05340',
    pinned: true,
  },
  {
    name: 'sentrisafe',
    href: 'https://github.com/Zarathustra09/sentrisafe',
    description: 'AI-driven safety routing app using Google Maps. Intelligent navigation with community-reported hazard awareness.',
    language: 'Dart',
    color: '#00B4AB',
    pinned: true,
  },
  {
    name: 'Couplay',
    href: 'https://github.com/Zarathustra09/Couplay',
    description: 'Flutter mobile application. A coupon and deals discovery platform connecting users to local business promotions.',
    language: 'Dart',
    color: '#00B4AB',
    pinned: true,
    stars: 2,
  },
  {
    name: 'OptiManage',
    href: 'https://github.com/Zarathustra09/OptiManage',
    description: 'Laravel-based management system with Blade templating. Comprehensive admin dashboard with role-based access and reporting.',
    language: 'Blade / Laravel',
    color: '#f05340',
    pinned: true,
  },
  {
    name: 'ProgressUp',
    href: 'https://github.com/Zarathustra09/ProgressUp',
    description: 'Laravel Blade application for tracking personal and team progress. Goal-setting and milestone management with visual progress indicators.',
    language: 'Blade / Laravel',
    color: '#f05340',
    pinned: true,
  },
]

export const skillGroups: SkillGroup[] = [
  {
    group: 'Frontend',
    badges: [
      { text: 'HTML5 / CSS3', tone: 'sb-blue' },
      { text: 'JavaScript', tone: 'sb-blue' },
      { text: 'Vue.js', tone: 'sb-blue' },
      { text: 'Tailwind CSS', tone: 'sb-blue' },
      { text: 'Bootstrap', tone: 'sb-cyan' },
      { text: 'React (basics)', tone: 'sb-cyan' },
      { text: 'Anime.js', tone: 'sb-purple' },
    ],
  },
  {
    group: 'Backend',
    badges: [
      { text: 'PHP', tone: 'sb-orange' },
      { text: 'Laravel', tone: 'sb-orange' },
      { text: 'Blade Templates', tone: 'sb-orange' },
      { text: 'REST APIs', tone: 'sb-green' },
      { text: 'Auth & RBAC', tone: 'sb-green' },
    ],
  },
  {
    group: 'Mobile & AR',
    badges: [
      { text: 'Flutter', tone: 'sb-cyan' },
      { text: 'Dart', tone: 'sb-cyan' },
      { text: 'ARKit / ARCore', tone: 'sb-purple' },
      { text: 'WebAR', tone: 'sb-purple' },
    ],
  },
  {
    group: 'Database & Cloud',
    badges: [
      { text: 'MySQL', tone: 'sb-blue' },
      { text: 'PostgreSQL', tone: 'sb-green' },
      { text: 'Google Cloud', tone: 'sb-orange' },
      { text: 'Google Maps API', tone: 'sb-cyan' },
      { text: 'Firebase', tone: 'sb-blue' },
    ],
  },
  {
    group: 'Tools & DevOps',
    badges: [
      { text: 'Git / GitHub', tone: 'sb-pink' },
      { text: 'Linux / cPanel', tone: 'sb-pink' },
      { text: 'Deployment & Hosting', tone: 'sb-pink' },
      { text: 'Composer / npm', tone: 'sb-orange' },
      { text: 'Postman', tone: 'sb-green' },
      { text: 'Figma', tone: 'sb-blue' },
    ],
  },
]

