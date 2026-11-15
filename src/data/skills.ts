export interface SkillCategory {
  title: string
  icon: string
  skills: string[]
  description: string
}

export const skillCategories: SkillCategory[] = [
  {
    title: 'Frontend Development',
    icon: '💻',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
    description: 'Modern, responsive user interfaces with cutting-edge frontend technologies.',
  },
  {
    title: 'Backend Development',
    icon: '⚙️',
    skills: ['Node.js', '.NET Core', 'C#', 'ASP.NET / ASPX', 'Express', 'REST APIs', 'Git'],
    description: 'Server-side logic, APIs, and application architecture for scalable systems.',
  },
  {
    title: 'Database & Data',
    icon: '🗄️',
    skills: ['Microsoft SQL Server', 'MySQL', 'PostgreSQL', 'Database Design', 'Data Management', 'Reporting & Analytics'],
    description: 'Relational databases, data modeling, and business intelligence reporting.',
  },
  {
    title: 'AI & Automation',
    icon: '🤖',
    skills: ['Claude AI', 'ChatGPT', 'Google Gemini', 'AI Agents', 'MCP Integrations', 'Prompt Engineering', 'Workflow Automation'],
    description: 'AI-powered business systems, intelligent agents, and automated workflows.',
  },
  {
    title: 'IT Infrastructure',
    icon: '🔐',
    skills: ['Windows Server 2012/2025', 'Windows 10/11', 'Active Directory', 'LAN & Wi-Fi', 'Servers & Storage', 'CCTV & NVR', 'Firewall', 'VPN', 'Network Administration', 'IT Security'],
    description: 'Complete IT infrastructure management, security, and network operations.',
  },
  {
    title: 'Hospital Technology',
    icon: '🏥',
    skills: ['HMIS', 'LIS Integration', 'Hospital Workflow Automation', 'IPD & OPD', 'OT Management', 'Lab & Radiology', 'Pharmacy', 'HR & Payroll', 'Hospital Reporting', 'Tally Integration'],
    description: 'Healthcare IT systems, hospital automation, and clinical workflow optimization.',
  },
  {
    title: 'CRM & Communication',
    icon: '📞',
    skills: ['Cratio CRM', 'MyOperator', 'IVR Systems', 'WhatsApp Business API', 'SMS API', 'RCS', 'DLT', 'Email Automation'],
    description: 'Customer relationship management and multi-channel communication automation.',
  },
  {
    title: 'Digital Growth',
    icon: '📈',
    skills: ['SEO', 'GEO', 'AEO', 'Google Business Profile', 'GA4', 'Search Console', 'Meta Ads', 'Social Media Strategy'],
    description: 'Search visibility, local SEO, and AI-powered discoverability across platforms.',
  },
]