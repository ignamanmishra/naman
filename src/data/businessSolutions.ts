export interface BusinessSolution {
  id: string
  title: string
  problem: string
  technology: string
  workflow: string
  benefits: string[]
  integrations: string[]
}

export const businessSolutions: BusinessSolution[] = [
  {
    id: 'website',
    title: 'Custom Website Development',
    problem: 'Businesses need a professional online presence that converts visitors into customers.',
    technology: 'React, Tailwind CSS, Node.js, .NET Core',
    workflow: 'Requirement Analysis → Design → Development → Testing → Deployment → Maintenance',
    benefits: ['Professional brand presence', 'Lead generation', 'Mobile-responsive design', 'SEO-friendly structure'],
    integrations: ['Google Analytics', 'WhatsApp API', 'CRM', 'Contact Forms'],
  },
  {
    id: 'crm',
    title: 'CRM Development & Integration',
    problem: 'Scattered customer data leads to missed opportunities and poor follow-up.',
    technology: 'Custom CRM, API Integration, Database',
    workflow: 'Lead Capture → CRM Entry → Lead Assignment → Follow-up → Conversion Tracking',
    benefits: ['Centralized customer data', 'Better lead tracking', 'Improved follow-up', 'Sales pipeline visibility'],
    integrations: ['WhatsApp API', 'SMS API', 'Email', 'Dialer Systems'],
  },
  {
    id: 'hrms',
    title: 'HRMS & Payroll Automation',
    problem: 'Manual attendance, leave, and payroll processing causes errors and delays.',
    technology: 'HRMS, Biometric Integration, Payroll Engine',
    workflow: 'Biometric Device → Attendance API → HRMS → Validation → Payroll → Salary Slip → Employee Portal',
    benefits: ['Reduced manual entry', 'Better payroll accuracy', 'Faster salary processing', 'Transparent reports'],
    integrations: ['Biometric Machines', 'Bank APIs', 'Employee Self-Service Portal'],
  },
  {
    id: 'whatsapp',
    title: 'WhatsApp & SMS Automation',
    problem: 'Manual customer communication is slow and inconsistent.',
    technology: 'WhatsApp Business API, SMS Gateway, IVR',
    workflow: 'Website/CRM → API → WhatsApp/SMS/IVR → Customer → Reporting Dashboard',
    benefits: ['Faster customer communication', 'Centralized lead management', 'Automated notifications', 'Better follow-up'],
    integrations: ['WhatsApp Cloud API', 'SMS Gateways', 'IVR Systems', 'CRM'],
  },
  {
    id: 'ai-assistant',
    title: 'AI Business Assistants',
    problem: 'Repetitive administrative tasks consume valuable employee time.',
    technology: 'Claude AI, ChatGPT, MCP, AI Agents',
    workflow: 'User Query → AI Analysis → Business System Integration → Response → Human Approval → Action',
    benefits: ['Less repetitive work', 'Faster information retrieval', 'Better decision support', 'Consistent reporting'],
    integrations: ['Gmail', 'Google Workspace', 'Microsoft 365', 'CRM', 'Databases'],
  },
  {
    id: 'reporting',
    title: 'Reporting Dashboards & Analytics',
    problem: 'Business data is scattered across systems, making reporting slow and inaccurate.',
    technology: 'SQL, BI Tools, API Integration, Data Visualization',
    workflow: 'Data Sources → ETL → Data Warehouse → Dashboard → Insights → Action',
    benefits: ['Real-time visibility', 'Better decisions', 'Automated reporting', 'Performance tracking'],
    integrations: ['SQL Server', 'MySQL', 'PostgreSQL', 'Google Sheets', 'Excel'],
  },
]