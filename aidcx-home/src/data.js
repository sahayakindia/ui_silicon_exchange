import imgHyderabad from './assets/pool-hyderabad.jpg'
import imgAbuDhabi from './assets/proj-campus.jpg'
import imgSingapore from './assets/proj-planned.jpg'
import imgMumbai from './assets/pool-mumbai.jpg'
import imgChennai from './assets/pool-chennai.jpg'

export const summary = {
  count: 15,
  targetMW: 898,
  countries: 10,
  locations: 15,
  context: '15 demo concepts',
}

export const problems = [
  { icon: 'FileQuestion', title: 'Claims without documents', detail: 'Power, land and permits still need to be checked.', href: '/trust-portfolio' },
  { icon: 'Network', title: 'Details in different places', detail: 'Listings and documents can tell different stories.', href: '/projects-1' },
  { icon: 'Clock', title: 'Repeated follow-ups', detail: 'Missing answers hold up a project review.', href: '/overview' },
  { icon: 'ShieldCheck', title: 'Unclear project status', detail: 'A proposal is not the same as a ready-to-build site.', href: '/projects-1' },
]

export const workflows = [
  { icon: 'Search', title: 'Find a project', detail: 'Browse locations, capacity targets and project stages.', href: '/projects-1' },
  { icon: 'ShieldCheck', title: 'Review the evidence', detail: 'See what is documented and what is still missing.', href: '/trust-portfolio' },
  { icon: 'TrendingUp', title: 'Check readiness', detail: 'Review project assessments and outstanding questions.', href: '/overview' },
  { icon: 'Landmark', title: 'Explore financing', detail: 'Review funding needs and financing options.', href: '/ai-compute-capital' },
  { icon: 'CheckCheck', title: 'Find GPU capacity', detail: 'Browse compute listings and leasing options.', href: '/gpu-leasing' },
]

export const audiences = [
  { icon: 'Building2', title: 'Enterprises', href: '/facilities' },
  { icon: 'Network', title: 'Data Center Operators', href: '/organizations' },
  { icon: 'Landmark', title: 'Investors & Banks', href: '/investors' },
  { icon: 'Cpu', title: 'Chip & Cooling Vendors', href: '/vendors' },
  { icon: 'HardHat', title: 'EPCs & OEMs', href: '/vendors' },
  { icon: 'Building2', title: 'Real Estate Partners', href: '/organizations' },
  { icon: 'Users', title: 'GCCs & AI Companies', href: '/gpu-leasing' },
]

export const projects = [
  { id: 'hyd-60', title: '60 MW AI Factory · Hyderabad', mw: 60, location: 'Hyderabad, India', stage: 'Concept / diligence', image: imgHyderabad },
  { id: 'auh-40', title: '40 MW AI Campus · Abu Dhabi', mw: 40, location: 'Abu Dhabi, UAE', stage: 'Assembly stage', image: imgAbuDhabi },
  { id: 'sin-80', title: 'Enterprise AI Factory · Singapore', mw: 80, location: 'Singapore', stage: 'Demand-led concept', image: imgSingapore },
  { id: 'bom-100', title: '100 MW AI Campus · Mumbai', mw: 100, location: 'Mumbai, India', stage: 'Concept / diligence', image: imgMumbai },
  { id: 'maa-48', title: '48 MW Coastal AI Factory · Chennai', mw: 48, location: 'Chennai, India', stage: 'Assembly stage', image: imgChennai },
]

export const navItems = [
  { icon: 'Home', label: 'Home', href: '/', active: true },
  { icon: 'LayoutGrid', label: 'Overview', href: '/overview' },
  { icon: 'Building2', label: 'Find Capacity', href: '/facilities' },
  { icon: 'Trophy', label: 'Leaderboard', href: '/leaderboard' },
  { icon: 'Cpu', label: 'Find GPUs', href: '/gpu-leasing' },
  { icon: 'Bot', label: 'Agent Command Center', href: '/agents' },
  { icon: 'Building2', label: 'Projects', href: '/projects-1' },
  { icon: 'ShieldCheck', label: 'Trust & Portfolio', href: '/trust-portfolio' },
  { icon: 'Users', label: 'Operators', href: '/organizations' },
  { icon: 'Users', label: 'Investors', href: '/investors' },
  { icon: 'LayoutGrid', label: 'Others', href: '#', menu: true },
]
