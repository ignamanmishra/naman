export interface Project {
  id: string
  title: string
  category: string
  overview: string
  challenge: string
  solution: string
  technologies: string[]
  features: string[]
  status: string
  demoLink?: string
}

export const projects: Project[] = [
  {
    id: 'hmis',
    title: 'Hospital HMIS Enhancements',
    category: 'Healthcare IT',
    overview: 'Enhanced Hospital Management Information System modules for OPD, IPD, OT, Lab, Radiology, and Pharmacy workflows.',
    challenge: 'Disconnected hospital department workflows causing delays in patient care and reporting.',
    solution: 'Integrated HMIS modules with real-time data synchronization across departments.',
    technologies: ['HMIS', 'SQL Server', '.NET Core', 'C#', 'ASP.NET'],
    features: ['OPD & IPD Management', 'OT Scheduling', 'Lab & Radiology Integration', 'Pharmacy Management', 'Hospital Reporting'],
    status: 'Completed',
  },
  {
    id: 'asset-automation',
    title: 'Hospital Asset Automation',
    category: 'Healthcare IT',
    overview: 'Automated tracking and management of hospital assets across departments.',
    challenge: 'Manual asset tracking leading to misplaced equipment and inefficient utilization.',
    solution: 'Digital asset management system with tracking, maintenance scheduling, and usage reports.',
    technologies: ['Database', 'Reporting System', 'Web Interface'],
    features: ['Asset Tracking', 'Maintenance Scheduling', 'Department-wise Reports', 'Usage Analytics'],
    status: 'Completed',
  },
  {
    id: 'hrfms',
    title: 'HRFMS - HR & Finance Management System',
    category: 'HRMS',
    overview: 'Human Resource and Financial Management System for hospital staff payroll and operations.',
    challenge: 'Manual payroll processing and HR record management causing errors and delays.',
    solution: 'Integrated HRFMS with attendance, leave, payroll, and employee self-service.',
    technologies: ['HRMS', 'Payroll', 'Database', 'Web Portal'],
    features: ['Employee Management', 'Payroll Processing', 'Leave Management', 'Salary Slip Generation', 'HR Dashboards'],
    status: 'Completed',
  },
  {
    id: 'payment-fms',
    title: 'Payment FMS',
    category: 'Business Systems',
    overview: 'Financial Management System for payment processing and tracking.',
    challenge: 'Manual payment tracking and reconciliation across multiple channels.',
    solution: 'Automated payment workflow with tracking, reconciliation, and reporting.',
    technologies: ['Payment Workflows', 'Database', 'API Integration', 'Reporting'],
    features: ['Payment Tracking', 'Reconciliation', 'Transaction Reports', 'Financial Dashboards'],
    status: 'Completed',
  },
  {
    id: 'checklist-delegation',
    title: 'Checklist & Delegation System',
    category: 'Business Systems',
    overview: 'Task management and delegation system for team workflow coordination.',
    challenge: 'Manual task assignment and tracking causing missed deadlines and unclear accountability.',
    solution: 'Digital checklist and delegation system with status tracking and notifications.',
    technologies: ['Task Management', 'Workflow', 'Database', 'Notifications'],
    features: ['Task Creation', 'Delegation Tracking', 'Status Updates', 'Deadline Alerts', 'Completion Reports'],
    status: 'Completed',
  },
  {
    id: 'balanced-scorecard',
    title: 'Balanced Scorecard System',
    category: 'Business Systems',
    overview: 'Performance measurement and management system using balanced scorecard methodology.',
    challenge: 'Lack of structured performance measurement across business dimensions.',
    solution: 'Balanced scorecard dashboard with KPIs, targets, and performance tracking.',
    technologies: ['Reporting', 'Dashboard', 'Database', 'Analytics'],
    features: ['KPI Tracking', 'Performance Dashboards', 'Scorecard Reports', 'Department Metrics'],
    status: 'Completed',
  },
  {
    id: 'crm-integration',
    title: 'CRM Integration',
    category: 'API Integration',
    overview: 'Integration of CRM systems with existing business workflows and communication channels.',
    challenge: 'Disconnected CRM data from customer communication channels.',
    solution: 'API-based CRM integration with WhatsApp, SMS, and email synchronization.',
    technologies: ['CRM API', 'WhatsApp API', 'SMS API', 'Integration Middleware'],
    features: ['Lead Sync', 'Communication Tracking', 'Automated Follow-ups', 'Customer History'],
    status: 'Completed',
  },
  {
    id: 'whatsapp-automation',
    title: 'WhatsApp Automation',
    category: 'AI Automation',
    overview: 'WhatsApp Business API automation for customer communication and notifications.',
    challenge: 'Manual customer messaging causing delayed responses and inconsistent follow-up.',
    solution: 'Automated WhatsApp workflows for appointment reminders, payment notifications, and customer updates.',
    technologies: ['WhatsApp Business API', 'Workflow Automation', 'Message Templates'],
    features: ['Automated Messages', 'Appointment Reminders', 'Payment Notifications', 'Customer Feedback'],
    status: 'Completed',
  },
  {
    id: 'tally-integration',
    title: 'Tally Integration',
    category: 'Business Systems',
    overview: 'Tally ERP integration with hospital and business software systems.',
    challenge: 'Manual data entry between Tally and operational systems causing accounting delays.',
    solution: 'API-based integration for seamless data flow between Tally and business applications.',
    technologies: ['Tally ERP', 'API Integration', 'Database', 'Accounting'],
    features: ['Data Sync', 'Financial Reporting', 'Invoice Integration', 'Accounting Automation'],
    status: 'Completed',
  },
  {
    id: 'salon-management',
    title: 'Salon & Skin Clinic Management',
    category: 'Healthcare IT',
    overview: 'Management system for salon and skin clinic operations including appointments and client management.',
    challenge: 'Manual appointment booking and client record management for wellness clinics.',
    solution: 'Digital salon management system with booking, client profiles, and service tracking.',
    technologies: ['Appointment System', 'Client Management', 'Database', 'Web Interface'],
    features: ['Appointment Booking', 'Client Profiles', 'Service Tracking', 'Staff Scheduling', 'Reports'],
    status: 'Completed',
  },
]
