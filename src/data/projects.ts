export interface Project {
  id: string
  title: string
  tagline: string
  category: 'Operations & HR' | 'Compliance & Assets' | 'Healthcare IT' | 'Enterprise Automation' | 'Bespoke Software'
  problem: string
  solution: string
  metric: { value: string; label: string }
  features: string[]
  technologies: string[]
  integrations: string[]
  accentColor: string
}

export const projects: Project[] = [
  {
    id: 'checklist-delegation',
    title: 'Checklist & Delegation Management System',
    tagline: 'Zero-drop task accountability, recurring SOPs & live escalation matrices',
    category: 'Operations & HR',
    problem:
      'In high-load businesses, verbal delegations and scattered WhatsApp messages lead to forgotten tasks, delayed deliverables, and zero accountability.',
    solution:
      'A web-based delegation engine with daily recurring checklists, time-stamped proof of completion, automatic escalation to managers, and live compliance dashboards.',
    metric: { value: '100%', label: 'Task Execution Rate' },
    features: [
      'Daily/Weekly recurring SOP checklists with digital sign-off',
      'Multi-level delegation with strict completion deadlines',
      'Proof-of-work photo & document attachment verification',
      'Automatic escalation alert matrix if tasks breach SLA',
      'Department-wise accountability and completion scorecards',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'WebSockets'],
    integrations: ['WhatsApp Business API', 'Email Notifications', 'Daily Morning Digest'],
    accentColor: '#e85429',
  },
  {
    id: 'document-subscription',
    title: 'Document & Subscription Compliance Manager',
    tagline: 'Zero-penalty legal, statutory, license & subscription renewal telemetry',
    category: 'Compliance & Assets',
    problem:
      'Companies routinely forget statutory license renewals (trade license, pollution, fire, medical council, software AMCs), resulting in heavy legal penalties, lapsed insurance, or operational shutdowns.',
    solution:
      'Centralized compliance vault that tracks document expiry timelines with automated 60, 30, 15, and 7-day advance multi-channel alerts and renewal milestone tracking.',
    metric: { value: '0', label: 'Lapsed Renewals or Penalties' },
    features: [
      'Secure encrypted cloud vault for company licenses, agreements & contracts',
      'Automated expiry countdown telemetry with multi-stage advance alerts',
      'Vendor AMC contract renewal and recurring SaaS license audit',
      'Departmental compliance audit logs & one-click statutory export',
      'Role-based access security preventing unauthorized document viewing',
    ],
    technologies: ['React', 'Node.js', 'Express', 'Microsoft SQL Server', 'Cron Automation'],
    integrations: ['Automated Email Dispatch', 'WhatsApp Expiry Alerts', 'PDF Exporter'],
    accentColor: '#2b3c33',
  },
  {
    id: 'hrfms',
    title: 'HR-FMS (HR & Facility Fleet Management System)',
    tagline: 'End-to-end workforce operations, multi-shift rosters & zero-error payroll',
    category: 'Operations & HR',
    problem:
      'Manual Excel attendance tracking, multi-shift overtime disputes, and manual payroll calculation consume days of HR effort and generate payroll errors.',
    solution:
      'Comprehensive HR platform linking real-time biometric machine logs directly with automated shift rotations, leave management, overtime calculations, and 1-click salary slip generation.',
    metric: { value: '90%', label: 'HR Processing Time Saved' },
    features: [
      'Multi-branch biometric attendance synchronization over LAN/Cloud',
      'Automated multi-shift roster allocation (day, night, emergency)',
      '1-click zero-error salary generation with bank NEFT payment exports',
      'Employee self-service portal for leave applications and payslips',
      'Facility & fleet duty logs with driver assignment and fuel tracking',
    ],
    technologies: ['.NET Core', 'C#', 'SQL Server', 'React', 'Biometric SDK API'],
    integrations: ['Biometric Hardware API', 'Tally ERP Sync', 'WhatsApp Payslip PDF', 'SMS Gateway'],
    accentColor: '#44584d',
  },
  {
    id: 'balanced-scorecard',
    title: 'Balanced Scorecard Strategic KPI System',
    tagline: 'Executive KPI tracking, department scorecards & quarterly appraisal telemetry',
    category: 'Operations & HR',
    problem:
      'Business leadership lacks real-time visibility into whether department heads and staff are meeting quarterly targets, leading to reactive annual reviews.',
    solution:
      'Digital Balanced Scorecard platform translating strategic goals into measurable operational, financial, customer, and internal process metrics with live scoring.',
    metric: { value: '4-Dimension', label: 'Balanced Performance Telemetry' },
    features: [
      'Four-quadrant balanced scorecard (Financial, Customer, Process, Learning)',
      'Individual & department-level target vs. actual variance analysis',
      'Objective weighted grading for quarterly appraisals and bonuses',
      'Executive leadership dashboards with red/amber/green health indicators',
      'Historical trend analytics and goal achievement progression',
    ],
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Chart.js'],
    integrations: ['Executive Email Reports', 'CSV/Excel Data Bridge', 'Role-Based Dashboards'],
    accentColor: '#e85429',
  },
  {
    id: 'birthday-anniversary',
    title: 'Birthday & Work Anniversary Engagement Automation',
    tagline: 'Automated multi-channel celebratory wishes for team and client retention',
    category: 'Enterprise Automation',
    problem:
      'Forgetting employee birthdays, doctor anniversaries, or VIP client milestones harms workplace culture and misses effortless relationship-building touchpoints.',
    solution:
      'Hands-off celebration engine that syncs employee and client registries to trigger personalized, branded celebration graphics and messages automatically on their milestone day.',
    metric: { value: '100%', label: 'Automated Milestone Coverage' },
    features: [
      'Dynamic branded greeting card generator with employee/client photo',
      'Scheduled 08:00 AM multi-channel delivery across WhatsApp, Email & SMS',
      'Internal TV / digital signage display integration for office lobbies',
      'HR gift voucher coordination alert and anniversary milestone badges',
      'Client relationship retention module for key stakeholders and doctors',
    ],
    technologies: ['Node.js', 'Canvas API', 'REST Microservice', 'Scheduled Daemons'],
    integrations: ['WhatsApp Business API', 'SMTP Email Engine', 'DLT SMS API'],
    accentColor: '#21352a',
  },
  {
    id: 'daily-meeting-operations',
    title: 'Daily Meeting Operations & Presence Tracker',
    tagline: 'Automated morning standups, attendance verification & MoM action tracking',
    category: 'Operations & HR',
    problem:
      'Daily morning meetings often start late, key stakeholders are absent without record, and verbal discussions evaporate without documented action items.',
    solution:
      'Digital standup portal that records attendance in seconds, auto-flags absent personnel, logs Minutes of Meeting (MoM), and assigns action items with target deadlines.',
    metric: { value: '< 60s', label: 'Standup Attendance & MoM Dispatch' },
    features: [
      'Rapid attendance verification for morning departmental standups',
      'Real-time automated notification to absent personnel and reporting heads',
      'Structured Minutes of Meeting (MoM) logger with instant PDF generation',
      'Direct conversion of meeting decisions into trackable action items',
      'Department punctuality scoring and monthly discipline telemetry',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Tailwind CSS'],
    integrations: ['Instant WhatsApp MoM Dispatch', 'Email Action Alerts', 'Calendar Sync'],
    accentColor: '#e85429',
  },
  {
    id: 'complaint-management',
    title: 'Multi-Channel Complaint & SLA Grievance System',
    tagline: 'Rapid ticket capture, automated department routing & strict SLA escalation',
    category: 'Operations & HR',
    problem:
      'Customer and patient complaints submitted verbally or on paper get delayed, neglected, or lost, damaging brand reputation and client trust.',
    solution:
      'Unified ticketing platform where complaints logged via QR codes, web forms, or WhatsApp are instantly categorized, assigned to department heads, and tracked against strict resolution SLAs.',
    metric: { value: '4x', label: 'Faster Resolution Turnaround' },
    features: [
      'Zero-login QR code scanning at hospital beds, counters, or offices',
      'Automated intelligent routing based on complaint category & severity',
      'Strict SLA countdown timers with color-coded countdown indicators',
      'Automatic escalation to management if tickets remain unresolved past SLA',
      'Client closure feedback rating and root-cause analysis reporting',
    ],
    technologies: ['React 19', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    integrations: ['WhatsApp Customer Updates', 'Manager SMS Alerts', 'Email Escalation'],
    accentColor: '#3e5046',
  },
  {
    id: 'asset-management',
    title: 'Enterprise Asset Lifecycle & QR Tracking System',
    tagline: 'Barcode/QR hardware audits, maintenance history & transfer custody logs',
    category: 'Compliance & Assets',
    problem:
      'Unorganized physical assets (medical machinery, IT computers, lab gear, furniture) get misplaced, warranties expire unnoticed, and branch transfers lack audit trails.',
    solution:
      'Full lifecycle asset management system tagging every physical asset with unique QR labels, tracking maintenance schedules, warranty lifespans, and branch transfer chains of custody.',
    metric: { value: '100%', label: 'Asset Visibility & Audit Trail' },
    features: [
      'Unique QR/Barcode generation and mobile scanner auditing',
      'Live equipment status (In Service, In Repair, Decommissioned, Standby)',
      'Inter-branch and inter-department asset transfer custody tracking',
      'Warranty expiry alerts and vendor AMC maintenance contract linking',
      'Asset depreciation calculation and annual financial inventory export',
    ],
    technologies: ['React', 'C# .NET Core', 'SQL Server', 'QR Code Engine'],
    integrations: ['Mobile Barcode Scanner', 'Excel Audit Export', 'Email Expiry Alerts'],
    accentColor: '#2b3c33',
  },
  {
    id: 'maintenance-management',
    title: 'CMMS Plant & Equipment Maintenance System',
    tagline: 'Preventive schedules, breakdown work orders & spare parts inventory',
    category: 'Compliance & Assets',
    problem:
      'Reactive maintenance leads to unexpected machine breakdowns, high emergency repair costs, patient delays in hospitals, and unrecorded technician duties.',
    solution:
      'Industrial-grade Computerized Maintenance Management System (CMMS) managing preventive maintenance cycles, emergency breakdown work orders, and spare parts stock.',
    metric: { value: '99.5%', label: 'Facility Machine Uptime' },
    features: [
      'Automated preventive maintenance calendars (daily, monthly, quarterly)',
      '1-click breakdown work order dispatch with technician mobile alerts',
      'Spare parts inventory depletion tracking with auto reorder thresholds',
      'Mean Time to Repair (MTTR) and Mean Time Between Failures (MTBF) analytics',
      'Digital technician task logs with photo upload of completed repairs',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Docker'],
    integrations: ['Technician WhatsApp Dispatch', 'SMS Breakdown Alerts', 'Inventory Sync'],
    accentColor: '#44584d',
  },
  {
    id: 'hospital-hmis',
    title: 'Hospital HMIS & Clinical Operations Platform',
    tagline: '24/7 centralized patient flow, bed telemetry, pharmacy & diagnostic lab sync',
    category: 'Healthcare IT',
    problem:
      'Disconnected clinic departments cause long patient queues, medication billing mismatches, delayed lab reports, and doctor coordination chaos.',
    solution:
      'End-to-end hospital management system deployed at SBH Group of Hospital with 99.9% uptime, unifying OPD registration, IPD ward allocation, OT scheduling, pharmacy POS, and pathology reports.',
    metric: { value: '99.9%', label: 'Hospital Uptime & Telemetry' },
    features: [
      'Tokenized digital OPD registration & automated doctor queue displays',
      'Real-time bed occupancy and ward telemetry with discharge management',
      'Pharmacy billing with live batch expiry detection and barcode POS',
      'Pathology lab LIS integration with automated PDF test report delivery',
      'Cloud PACS radiology connectivity for instant diagnostic imaging',
    ],
    technologies: ['C# .NET Core', 'ASP.NET', 'SQL Server', 'React', 'Windows Server 2025'],
    integrations: ['WhatsApp Report Dispatch', 'Tally ERP Sync', 'Biometric HRMS Sync', 'SMS Gateway'],
    accentColor: '#2a6f50',
  },
  {
    id: 'social-media-automation',
    title: 'Social Media & Automated Review Orchestration',
    tagline: 'Cross-platform scheduled publishing, lead capture & 5-star review workflows',
    category: 'Enterprise Automation',
    problem:
      'Maintaining consistent social presence and collecting Google reviews requires daily manual effort that busy companies neglect.',
    solution:
      'Automated distribution pipeline that schedules multi-platform posts, captures leads from social campaigns, and triggers automated post-service review requests to happy customers.',
    metric: { value: '3.5x', label: 'Google Review & Social Reach Lift' },
    features: [
      'Multi-channel scheduled content publishing (LinkedIn, Facebook, Instagram)',
      'Post-service automated WhatsApp review request with 1-click Google link',
      'Negative feedback containment router alerting management before public posting',
      'Lead intake sync directly from social advertisements into internal CRM',
      'Centralized engagement analytics and follower growth telemetry',
    ],
    technologies: ['Node.js', 'Meta Graph API', 'LinkedIn API', 'Google Business Profile API'],
    integrations: ['WhatsApp Review Automation', 'CRM Lead Sync', 'Email Notifications'],
    accentColor: '#e85429',
  },
  {
    id: 'event-management',
    title: 'Event & Delegate Management System',
    tagline: 'Digital QR passes, automated check-in verification & guest communications',
    category: 'Enterprise Automation',
    problem:
      'Organizing corporate conferences, medical summits, or private events with paper passes causes huge entrance bottlenecks, unauthorized entries, and zero post-event attendance tracking.',
    solution:
      'End-to-end event operations platform generating unique encrypted QR entry passes sent directly via WhatsApp & Email, scanned within 1 second at the gate with real-time attendee dashboards.',
    metric: { value: '< 1 sec', label: 'Gate Check-in Verification' },
    features: [
      'Self-service registration portal with instant encrypted QR pass generation',
      'Automated WhatsApp & Email delivery of passes with venue Google Maps link',
      'High-speed mobile camera QR scanner for instant check-in at entry gates',
      'Live attendee headcount, VIP alerts & session-wise presence tracking',
      'Automated post-event thank you messages and feedback collection',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'QR Scanner API'],
    integrations: ['WhatsApp Business API', 'Email Pass Dispatch', 'SMS Gateway', 'Excel Export'],
    accentColor: '#2b3c33',
  },
  {
    id: 'bespoke-software',
    title: 'Custom Enterprise Software & API Middleware',
    tagline: 'Built specifically to your workflow — high performance, low cost, rapid delivery',
    category: 'Bespoke Software',
    problem:
      'Off-the-shelf software is expensive, rigid, and forces businesses to change their proven operating habits to match inflexible software.',
    solution:
      'Tailored custom software engineered precisely around your business workflows at affordable cost — with full WhatsApp API integration, automated email engines, database bridges, and custom dashboards.',
    metric: { value: '100%', label: 'Tailored to Your Exact Workflow' },
    features: [
      'Requirements-first architecture engineered around your exact daily flow',
      'Native WhatsApp Business API, SMS, and transactional email integration',
      'Custom database bridges connecting legacy systems, Excel & Tally ERP',
      'Clean modern UI that your operational staff can learn in less than 30 minutes',
      'Cost-effective delivery with zero per-user recurring monthly penalties',
    ],
    technologies: ['React 19', 'TypeScript', 'Node.js', 'C# .NET', 'Python', 'PostgreSQL'],
    integrations: ['WhatsApp API', 'Email Integration', 'Payment Gateways', 'Tally ERP', 'Custom APIs'],
    accentColor: '#1b2621',
  },
]
