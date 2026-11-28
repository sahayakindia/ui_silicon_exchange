// Content for the redesigned landing page. Project data is reused from ../data.js.
// Evidence statuses below are DEMO values for illustration, not verified records.
export { summary, projects, problems, workflows, audiences } from '../data.js'

export const primaryNav = [
  { label: 'Projects', href: '/projects-1' },
  { label: 'Find Capacity', href: '/facilities' },
  { label: 'Find GPUs', href: '/gpu-leasing' },
  { label: 'Trust & Portfolio', href: '/trust-portfolio' },
  { label: 'Investors', href: '/investors' },
]
export const moreNav = [
  { label: 'Overview', href: '/overview', icon: 'LayoutGrid', note: 'Market snapshot' },
  { label: 'Leaderboard', href: '/leaderboard', icon: 'Trophy', note: 'Top projects by readiness' },
  { label: 'Agent Command Center', href: '/agents', icon: 'Bot', note: 'AI agents for diligence' },
  { label: 'Operators', href: '/organizations', icon: 'Users', note: 'Operator directory' },
  { label: 'AI Compute Capital', href: '/ai-compute-capital', icon: 'Landmark', note: 'Financing options' },
]

export const regionOf = { 'hyd-60': 'India', 'bom-100': 'India', 'maa-48': 'India', 'auh-40': 'Middle East', 'sin-80': 'Southeast Asia' }

export const evidence = {
  'hyd-60': { Land: 'documented', Power: 'pending', Permits: 'pending', Connectivity: 'documented', Cooling: 'missing', Demand: 'pending' },
  'auh-40': { Land: 'documented', Power: 'documented', Permits: 'documented', Connectivity: 'documented', Cooling: 'pending', Demand: 'pending' },
  'sin-80': { Land: 'pending', Power: 'missing', Permits: 'missing', Connectivity: 'documented', Cooling: 'pending', Demand: 'documented' },
  'bom-100': { Land: 'documented', Power: 'pending', Permits: 'missing', Connectivity: 'documented', Cooling: 'pending', Demand: 'missing' },
  'maa-48': { Land: 'documented', Power: 'documented', Permits: 'pending', Connectivity: 'documented', Cooling: 'documented', Demand: 'pending' },
}

export const steps = [
  { icon: 'Search', title: 'Discover', text: 'Search projects by location, capacity target and stage.' },
  { icon: 'FileCheck2', title: 'Review evidence', text: 'See which documents are on file and which are missing.' },
  { icon: 'MessagesSquare', title: 'Ask questions', text: 'Raise open questions with the sponsor in one place.' },
  { icon: 'Handshake', title: 'Decide next step', text: 'Move to diligence, financing or capacity discussions.' },
]

export const roles = [
  {
    id: 'sponsors', label: 'Sponsors', icon: 'Building2',
    title: 'Present your project with the evidence behind it.',
    points: ['Publish a structured project record', 'Attach land, power and permit documents', 'Answer buyer and investor questions once'],
    cta: { label: 'List a project', href: '/projects-1' },
  },
  {
    id: 'buyers', label: 'Capacity buyers', icon: 'Cpu',
    title: 'Find AI-ready capacity you can actually plan around.',
    points: ['Filter by MW, location and stage', 'Compare readiness side by side', 'Browse GPU leasing listings'],
    cta: { label: 'Find capacity', href: '/facilities' },
  },
  {
    id: 'investors', label: 'Investors & banks', icon: 'Landmark',
    title: 'Screen opportunities before committing diligence time.',
    points: ['See documented vs. missing items at a glance', 'Track project stage and funding needs', 'Shortlist projects for deeper review'],
    cta: { label: 'Explore investments', href: '/investors' },
  },
  {
    id: 'vendors', label: 'Vendors & EPCs', icon: 'HardHat',
    title: 'Meet projects that need what you build.',
    points: ['Spot projects by cooling and power needs', 'Connect with sponsors early', 'Show your capabilities to the network'],
    cta: { label: 'Join as a vendor', href: '/vendors' },
  },
]

export const faqs = [
  { q: 'Is AIDCX a verification or certification service?', a: 'No. AIDCX organises project records and shows which supporting documents are on file. It helps you decide what to investigate next; it does not replace independent diligence.' },
  { q: 'What do the MW figures mean?', a: 'MW figures on project records are concept capacity targets stated by the sponsor, not operating supply.' },
  { q: 'Who can list a project?', a: 'Project sponsors, developers and operators can create a record. Published records are approved for display, not independently verified.' },
  { q: 'Are the projects on this page real?', a: 'The projects shown here are demo concepts with illustrative imagery, used to show how records and evidence reviews work.' },
  { q: 'How are documents shared?', a: 'Sponsors choose what to attach to a record. Sensitive documents can be shared with specific reviewers rather than published openly.' },
]
