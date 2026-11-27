import jsPDF from 'jspdf'

/**
 * Loads an image from a URL and converts it to a base64 DataURL
 */
function loadImageAsDataURL(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image()
    img.crossOrigin = 'Anonymous'
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth || img.width || 300
        canvas.height = img.naturalHeight || img.height || 300
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(null)
          return
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', 0.9))
      } catch {
        resolve(null)
      }
    }
    img.onerror = () => resolve(null)
    img.src = url
  })
}

/**
 * Generates an executive-level, luxury-themed Resume/CV PDF
 * Matching the website color palette:
 * Forest Olive (#1b2621), Terracotta (#e85429), Mineral Sage (#edf2ee), White (#ffffff)
 */
export async function generateResumePDF(): Promise<void> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  })

  // Colors
  const forestOlive = [27, 38, 33] as const // #1b2621
  const terracotta = [232, 84, 41] as const // #e85429
  const darkSlate = [22, 34, 27] as const // #16221b
  const mutedSage = [86, 108, 96] as const // #566c60
  const lightSage = [244, 247, 245] as const // #f4f7f5
  const borderSage = [216, 226, 220] as const // #d8e2dc

  // Calculate tenure at SBH Group of Hospital
  const startDate = new Date(2025, 6, 1)
  const now = new Date()
  let years = now.getFullYear() - startDate.getFullYear()
  let months = now.getMonth() - startDate.getMonth()
  let days = now.getDate() - startDate.getDate()
  if (days < 0) {
    months--
    days += new Date(now.getFullYear(), now.getMonth(), 0).getDate()
  }
  if (months < 0) {
    years--
    months += 12
  }

  // Load user profile photo
  const photoData =
    (await loadImageAsDataURL('/assets/profile-premium.png')) ||
    (await loadImageAsDataURL('/assets/profile.png')) ||
    (await loadImageAsDataURL('/assets/profile.webp'))

  // =========================================================================
  // PAGE 1: HEADER & EXECUTIVE PROFILE
  // =========================================================================

  // Top Forest Olive Hero Banner (Height: 52mm)
  doc.setFillColor(...forestOlive)
  doc.rect(0, 0, 210, 52, 'F')

  // Terracotta decorative accent bar
  doc.setFillColor(...terracotta)
  doc.rect(0, 52, 210, 2, 'F')

  // Profile Image on Right
  if (photoData) {
    try {
      // Photo outer white border
      doc.setFillColor(255, 255, 255)
      doc.roundedRect(164, 7, 32, 38, 3, 3, 'F')
      doc.addImage(photoData, 'JPEG', 165, 8, 30, 36)
    } catch {
      // Fallback monogram badge if draw fails
      drawMonogramBadge(doc, 165, 10)
    }
  } else {
    drawMonogramBadge(doc, 165, 10)
  }

  // Header Title & Identity
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(22)
  doc.text('NAMAN MISHRA', 15, 18)

  doc.setFontSize(8.5)
  doc.setTextColor(...terracotta)
  doc.text('IT & SOFTWARE HEAD  |  FULL STACK SOFTWARE ENGINEER  |  AI AUTOMATION SPECIALIST', 15, 26)

  // Subtitle pills & metadata
  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(220, 230, 224)
  doc.text('Organization: SBH Group of Hospital, Raipur  |  Founder: NM iNfotech', 15, 34)
  doc.text('Email: info@namanmishra.in  |  Website: https://namanmishra.in  |  Raipur, Chhattisgarh', 15, 41)
  doc.text('LinkedIn: linkedin.com/in/ignamanmishra  |  GitHub: github.com/ignamanmishra', 15, 47)

  let cursorY = 62

  // Section Heading Helper
  const drawSectionHeading = (title: string, yPos: number): number => {
    doc.setFillColor(...forestOlive)
    doc.rect(15, yPos, 3, 6, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(11)
    doc.setTextColor(...darkSlate)
    doc.text(title.toUpperCase(), 21, yPos + 4.8)

    doc.setDrawColor(...borderSage)
    doc.setLineWidth(0.4)
    doc.line(75, yPos + 3.5, 195, yPos + 3.5)
    return yPos + 9
  }

  // 1. EXECUTIVE PROFILE
  cursorY = drawSectionHeading('Executive Profile', cursorY)
  doc.setFillColor(...lightSage)
  doc.roundedRect(15, cursorY, 180, 22, 2, 2, 'F')

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8.5)
  doc.setTextColor(...darkSlate)
  const summaryText =
    'Seasoned technology leader and software architect with 10+ years of active production engineering and 40+ verified professional credentials. Currently heading IT & Software operations at SBH Group of Hospital in Raipur, Chhattisgarh, orchestrating 24/7 mission-critical hospital HMIS, clinical automation, autonomous AI agent pipelines, and enterprise server infrastructure with 99.9% uptime.'
  const splitSummary = doc.splitTextToSize(summaryText, 172)
  doc.text(splitSummary, 19, cursorY + 5.5)

  cursorY += 27

  // 2. CORE SPECIALIZATIONS & EXPERTISE
  cursorY = drawSectionHeading('Core Areas of Expertise', cursorY)

  const competencies = [
    {
      title: 'Hospital HMIS & Clinical IT',
      desc: 'Centralized OPD/IPD queue orchestration, bed telemetry, pharmacy billing & stock, pathology LIS sync, and cloud PACS radiology imaging.',
    },
    {
      title: 'Enterprise AI & Agentic Pipelines',
      desc: 'Autonomous multi-agent workflows using Claude 3.7, Gemini 2.0, GPT-4o, DeepSeek, LangChain, n8n, automated document OCR, and CRM sync.',
    },
    {
      title: 'Full Stack Software Engineering',
      desc: 'Custom web platforms, modular SPAs, React 19, TypeScript, Next.js, Node.js, Express, C# .NET Core, REST APIs, and microservices.',
    },
    {
      title: 'Biometric HRMS & Process Automation',
      desc: 'Multi-branch biometric attendance-to-cloud sync, automated multi-shift calculations, overtime tracking, and 1-click zero-error salary slips.',
    },
    {
      title: 'Enterprise Servers & Cybersecurity',
      desc: 'Windows Server 2025, Active Directory, hardware RAID arrays, automated off-site cryptographic backups, firewall rules, and site VPNs.',
    },
    {
      title: 'Search Architecture & Digital Growth',
      desc: 'Generative Engine Optimization (GEO/AEO), Google Rich Snippets, Schema.org graph engineering, and dominating high-intent local search.',
    },
  ]

  // Render 2-column grid of competencies
  const colWidth = 87
  competencies.forEach((comp, idx) => {
    const isCol2 = idx % 2 === 1
    const xPos = isCol2 ? 108 : 15
    const yBox = cursorY + Math.floor(idx / 2) * 19

    doc.setFillColor(255, 255, 255)
    doc.setDrawColor(...borderSage)
    doc.setLineWidth(0.3)
    doc.roundedRect(xPos, yBox, colWidth, 16, 1.5, 1.5, 'FD')

    // Bullet dot
    doc.setFillColor(...terracotta)
    doc.circle(xPos + 3.5, yBox + 4.5, 1.2, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8)
    doc.setTextColor(...forestOlive)
    doc.text(comp.title, xPos + 6.5, yBox + 4.8)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(6.8)
    doc.setTextColor(...mutedSage)
    const splitDesc = doc.splitTextToSize(comp.desc, colWidth - 7)
    doc.text(splitDesc, xPos + 3.5, yBox + 8.5)
  })

  cursorY += 63

  // 3. PROFESSIONAL EXPERIENCE
  cursorY = drawSectionHeading('Professional Experience & Leadership', cursorY)

  // Role 1: SBH Group of Hospital
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.setTextColor(...forestOlive)
  doc.text('IT & Software Head  •  SBH Group of Hospital', 15, cursorY)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(...terracotta)
  doc.text(`Raipur, Chhattisgarh  |  01 July 2025 – Present (${years}y ${months}m ${days}d)`, 15, cursorY + 4.5)

  doc.setFontSize(7.5)
  doc.setTextColor(...darkSlate)
  const sbhPoints = [
    '• Directs end-to-end IT, HMIS, network, server, and software infrastructure for high-throughput multi-speciality hospital.',
    '• Engineered 99.9% uptime architecture with redundant Windows Server 2025 domain controllers and off-site backup vault.',
    '• Integrated 5 disparate clinical workflows (OPD token queue, IPD ward allocation, Pharmacy inventory, Diagnostics, Billing).',
    '• Implemented multi-location biometric HRMS machine synchronization for 100+ hospital staff with zero-error salary generation.',
  ]
  sbhPoints.forEach((pt, i) => {
    doc.text(pt, 17, cursorY + 9.5 + i * 4)
  })

  cursorY += 28

  // Role 2: NM iNfotech
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(9.5)
  doc.setTextColor(...forestOlive)
  doc.text('Founder & Lead Solutions Architect  •  NM iNfotech', 15, cursorY)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(8)
  doc.setTextColor(...terracotta)
  doc.text('Raipur, Chhattisgarh & Central India  |  10+ Years Active Experience', 15, cursorY + 4.5)

  doc.setFontSize(7.5)
  doc.setTextColor(...darkSlate)
  const nmPoints = [
    '• Delivered 40+ custom software, web, and enterprise automation projects across Chhattisgarh and Madhya Pradesh.',
    '• Architected bespoke AI workflow automations using Claude AI, Gemini, and n8n, eliminating 70% of manual repetitive tasks.',
    '• Built custom full-stack solutions with React, TypeScript, Node.js, and C# .NET for commercial and healthcare clients.',
    '• Led technical digital growth, Generative Engine Optimization (GEO), and high-intent local Raipur search dominance.',
  ]
  nmPoints.forEach((pt, i) => {
    doc.text(pt, 17, cursorY + 9.5 + i * 4)
  })

  cursorY += 28

  // 4. TECHNICAL TOOLING MATRIX
  cursorY = drawSectionHeading('Technical Stack & Tooling Matrix', cursorY)

  const techRows = [
    { cat: 'Languages & Frontend', items: 'React 19, TypeScript, JavaScript, Next.js, HTML5, CSS3, Tailwind CSS, Bootstrap, Vite' },
    { cat: 'Backend & APIs', items: 'Node.js, Express, C# .NET Core, ASP.NET, Python (FastAPI/Django), REST APIs, JSON' },
    { cat: 'Databases & Storage', items: 'Microsoft SQL Server, PostgreSQL, MySQL, MongoDB, Redis, Database Modeling & Analytics' },
    { cat: 'AI & Automations', items: 'Claude 3.7, Google Gemini 2.0, OpenAI GPT-4o, DeepSeek, LangChain, n8n, Make, Agentic Workflows' },
    { cat: 'Healthcare & Systems', items: 'Hospital HMIS, LIS/RIS Integration, PACS Radiology, Biometric HRMS, Tally ERP Integration' },
    { cat: 'Servers & Security', items: 'Windows Server 2025/2012, Active Directory, RAID Topology, Cryptographic Backups, VPN, Firewall' },
  ]

  techRows.forEach((row, i) => {
    const yRow = cursorY + i * 5.2
    doc.setFillColor(i % 2 === 0 ? lightSage[0] : 255, i % 2 === 0 ? lightSage[1] : 255, i % 2 === 0 ? lightSage[2] : 255)
    doc.rect(15, yRow - 3.5, 180, 5.2, 'F')

    doc.setFont('helvetica', 'bold')
    doc.setFontSize(7.2)
    doc.setTextColor(...forestOlive)
    doc.text(row.cat + ':', 17, yRow)

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(7)
    doc.setTextColor(...darkSlate)
    doc.text(row.items, 56, yRow)
  })

  // Page 1 Footer
  doc.setDrawColor(...borderSage)
  doc.setLineWidth(0.4)
  doc.line(15, 283, 195, 283)

  doc.setFont('helvetica', 'normal')
  doc.setFontSize(7)
  doc.setTextColor(...mutedSage)
  doc.text('Naman Mishra • Official Portfolio: https://namanmishra.in • Primary Email: info@namanmishra.in', 15, 287)
  doc.text('Page 1 of 1  •  Raipur, Chhattisgarh, India', 195, 287, { align: 'right' })

  // Save the PDF
  doc.save('Naman-Mishra-Executive-Resume.pdf')
}

function drawMonogramBadge(doc: jsPDF, x: number, y: number) {
  doc.setFillColor(232, 84, 41)
  doc.roundedRect(x, y, 30, 32, 4, 4, 'F')
  doc.setTextColor(255, 255, 255)
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(16)
  doc.text('NM', x + 15, y + 18, { align: 'center' })
  doc.setFontSize(6)
  doc.text('OFFICIAL', x + 15, y + 25, { align: 'center' })
}
