export interface NavItem {
  label: string
  href: string
  isCTA?: boolean
  description?: string
  category?: 'main' | 'solutions' | 'resources'
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/', category: 'main' },
  { label: 'About', href: '/about', category: 'main' },
  { label: 'Experience', href: '/experience', category: 'main' },
  { label: 'Skills', href: '/skills', category: 'main' },
  { label: 'AI Automation', href: '/ai-automation', category: 'solutions', description: 'Agentic workflows, prompt engineering, Claude & ChatGPT integration' },
  { label: 'Software Dev', href: '/software-development', category: 'solutions', description: 'Full stack React, TypeScript, Node.js, .NET Core & SQL systems' },
  { label: 'Healthcare IT', href: '/healthcare-it', category: 'solutions', description: 'HMIS, hospital infrastructure, clinical workflows & integrations' },
  { label: 'Business Systems', href: '/business-automation', category: 'solutions', description: 'HRMS, biometric attendance, payroll & process automation' },
  { label: 'Digital Growth', href: '/digital-growth', category: 'solutions', description: 'Technical SEO, Local SEO, GA4 & Generative Engine Optimization' },
  { label: 'Projects', href: '/projects', category: 'main' },
  { label: 'Certifications', href: '/certifications', category: 'main' },
  { label: 'Knowledge Hub', href: '/knowledge-hub', category: 'resources', description: 'AI tools directory, Python roadmaps & Windows troubleshooting' },
  { label: 'NM iNfotech', href: '/nminfotech', category: 'resources' },
  { label: 'Contact', href: '/contact', isCTA: true },
]
