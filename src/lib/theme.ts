export const THEME = {
  background: '#06070A',
  primary: '#FFFFFF',
  accent: '#4F7DFF',
  glow: '#7DA7FF',
  secondary: '#BFC8D8',
  accentRgb: '79, 125, 255',
  glowRgb: '125, 167, 255',
} as const;

export const SERVICES = [
  { title: 'Enterprise Software', description: 'Scalable systems built for mission-critical operations.' },
  { title: 'Mobile Applications', description: 'Native and cross-platform mobile experiences.' },
  { title: 'Cloud Infrastructure', description: 'Cloud-native architecture and deployment pipelines.' },
  { title: 'AI & Automation', description: 'Intelligent automation and machine learning solutions.' },
  { title: 'E-Commerce', description: 'End-to-end digital commerce platforms.' },
  { title: 'Custom ERP', description: 'Tailored enterprise resource planning systems.' },
  { title: 'CRM Systems', description: 'Customer relationship management at scale.' },
  { title: 'SaaS Products', description: 'Full-stack SaaS product development.' },
  { title: 'Process Automation', description: 'Workflow optimization and intelligent automation.' },
] as const;

export const PROCESS_STEPS = [
  { label: 'Discover', description: 'Deep-dive into your vision, goals, and technical landscape.' },
  { label: 'Design', description: 'Craft elegant architectures and intuitive interfaces.' },
  { label: 'Develop', description: 'Build with precision using modern engineering practices.' },
  { label: 'Deploy', description: 'Ship with confidence through automated pipelines.' },
  { label: 'Scale', description: 'Evolve your system as your business grows.' },
] as const;

export const STATS = [
  { value: 250, suffix: '+', label: 'Projects' },
  { value: 50, suffix: '+', label: 'Clients' },
  { value: 8, suffix: '+', label: 'Countries' },
  { value: 99, suffix: '%', label: 'Satisfaction' },
] as const;

export const TESTIMONIALS = [
  { quote: 'THE HELPEX transformed our legacy systems into a modern, scalable platform. The craftsmanship is unmatched.', author: 'Sarah Chen', role: 'CTO, Vertex Industries' },
  { quote: 'Their attention to engineering detail is extraordinary. Every system they build feels like it was designed to last decades.', author: 'Marcus Webb', role: 'VP Engineering, NovaTech' },
  { quote: 'Working with THE HELPEX felt like having an elite engineering team embedded in our organization.', author: 'Aisha Patel', role: 'CEO, Stratos Cloud' },
  { quote: 'They don\'t just write code — they architect solutions. Our platform handles 10x the load since their overhaul.', author: 'James Ortega', role: 'Director of Technology, Pulse Digital' },
] as const;
