export interface NavItem {
  label: string
  href: string
  isCTA?: boolean
}

export const navItems: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Experience', href: '/experience' },
  { label: 'Skills', href: '/skills' },
  { label: 'AI Automation', href: '/ai' },
  { label: 'Projects', href: '/projects' },
  { label: 'Business Solutions', href: '/business' },
  { label: 'Healthcare', href: '/healthcare' },
  { label: 'Digital Marketing', href: '/digital-marketing' },
  { label: 'Certifications', href: '/certifications' },
  { label: 'NM iNfotech', href: '/nminfotech' },
  { label: 'Contact', href: '/contact', isCTA: true },
]