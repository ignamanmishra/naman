import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageSquare, X, Send, Bot, Sparkles, RefreshCw } from 'lucide-react'

interface Message {
  id: string
  sender: 'bot' | 'user'
  text: string
  time: string
}

export const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      sender: 'bot',
      text: "Hello! 👋 I am Naman Mishra's AI Assistant.\n\nHow can I help you today? You can ask about our enterprise systems, hospital HMIS, AI automation pipelines, custom software development, or describe any operational challenge your business is facing.",
      time: 'Just now',
    },
  ])

  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  // Conversational Lead capture state
  const [leadStep, setLeadStep] = useState<'idle' | 'awaiting_name' | 'awaiting_email' | 'awaiting_details'>('idle')
  const [leadData, setLeadData] = useState({
    name: '',
    email: '',
    service: 'Direct Technical Consultation',
    details: '',
  })

  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    if (isOpen) {
      scrollToBottom()
    }
  }, [messages, isTyping, isOpen])

  const quickQuestions = [
    'Hospital HMIS & Healthcare IT',
    'Enterprise AI & Automation',
    'Custom Software Engineering',
    'Which AI is best for my business?',
    'Request Consultation',
  ]

  // Intelligent Context-Aware AI Knowledge & Problem Diagnostician
  const generateAIResponse = async (userText: string): Promise<{ text: string; nextLeadStep?: 'awaiting_name' | 'awaiting_email' | 'awaiting_details' }> => {
    const q = userText.toLowerCase().trim()

    // -------------------------------------------------------------
    // 1. CONVERSATIONAL LEAD CAPTURE (Only runs when triggered)
    // -------------------------------------------------------------
    if (leadStep === 'awaiting_name') {
      const extractedName = userText.replace(/my name is|mera naam|naam hai|i am|this is|naam/gi, '').trim()
      const cleanName = extractedName || userText
      setLeadData((prev) => ({ ...prev, name: cleanName }))
      setLeadStep('awaiting_email')
      return {
        text: `Nice to meet you, ${cleanName}! Please provide your Work Email address so our technical team can review your project and send the proposal.`,
        nextLeadStep: 'awaiting_email',
      }
    }

    if (leadStep === 'awaiting_email') {
      const emailRegex = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/
      const match = userText.match(emailRegex)
      if (match) {
        const foundEmail = match[0]
        setLeadData((prev) => ({ ...prev, email: foundEmail }))
        setLeadStep('awaiting_details')
        return {
          text: `Got your email: ${foundEmail} 👍\n\nNow, please briefly describe your requirement or the problem you want to solve (e.g. Hospital HMIS software, custom web app, AI automated workflows, biometric sync, etc.):`,
          nextLeadStep: 'awaiting_details',
        }
      } else {
        return {
          text: 'Please enter a valid email address (e.g. name@company.com or name@gmail.com) so we can connect with you.',
          nextLeadStep: 'awaiting_email',
        }
      }
    }

    if (leadStep === 'awaiting_details') {
      const finalDetails = userText.trim()
      setLeadData((prev) => ({ ...prev, details: finalDetails }))
      setLeadStep('idle')

      // Detect service context from conversation
      let detectedService = 'Direct Technical Consultation'
      const fullContext = (finalDetails + ' ' + leadData.details).toLowerCase()
      if (fullContext.includes('hospital') || fullContext.includes('hmis') || fullContext.includes('clinic')) {
        detectedService = 'Hospital HMIS & Clinical Operations'
      } else if (fullContext.includes('ai') || fullContext.includes('automation') || fullContext.includes('agent')) {
        detectedService = 'AI Automation & Agentic Workflows'
      } else if (fullContext.includes('biometric') || fullContext.includes('hrms') || fullContext.includes('attendance')) {
        detectedService = 'Biometric HRMS & Business Automation'
      } else if (fullContext.includes('app') || fullContext.includes('software') || fullContext.includes('website')) {
        detectedService = 'Custom Full Stack Software Engineering'
      }

      // Submit lead via API to Resend
      try {
        await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            fullName: leadData.name || 'Chatbot Client',
            workEmail: leadData.email,
            service: detectedService,
            projectDetails: `[Chatbot Consultation Enquiry]: ${finalDetails}`,
            consent: true,
          }),
        })
      } catch (err) {
        console.error('Chatbot lead submission error:', err)
      }

      return {
        text: `Thank you, ${leadData.name || ''}! Your enquiry has been received successfully. Our team will review your requirement and connect with you shortly via email.`,
      }
    }

    // -------------------------------------------------------------
    // 2. EXPLICIT PROJECT INQUIRY / CONSULTATION INTENT
    // -------------------------------------------------------------
    if (
      q === 'request consultation' ||
      q.includes('hire') ||
      q.includes('quotation') ||
      q.includes('get a quote') ||
      q.includes('pricing') ||
      q.includes('cost of') ||
      q.includes('start a project') ||
      q.includes('consult with naman') ||
      q.includes('connect with naman') ||
      q.includes('project banwana') ||
      q.includes('enquiry submit')
    ) {
      setLeadStep('awaiting_name')
      return {
        text: "We would be glad to collaborate on your project! Naman Mishra builds custom enterprise software, hospital HMIS, and AI automation systems.\n\nTo begin scoping your requirement, may I have your full name?",
        nextLeadStep: 'awaiting_name',
      }
    }

    // -------------------------------------------------------------
    // 3. EMPATHETIC PROBLEM SOLVING (Reassuring Client First)
    // -------------------------------------------------------------

    // Problem: Billing, Invoicing, Pharmacy or Accounting bottlenecks
    if (
      q.includes('billing') ||
      q.includes('invoice') ||
      q.includes('tally') ||
      q.includes('gst') ||
      q.includes('bill slow') ||
      q.includes('queue') ||
      q.includes('hisab')
    ) {
      return {
        text: "Please don't worry! We understand how frustrating and costly billing delays and manual reconciliation errors can be for your operations.\n\nNaman Mishra has engineered high-throughput billing systems that eliminate queues completely:\n\n• Instant barcode/QR item scanning with live batch & expiry checks\n• Automated bidirectional Tally ERP synchronization\n• Real-time digital receipts sent via SMS & WhatsApp\n• Zero-error GST reports and multi-counter cash settlement\n\nWould you like to discuss automating your billing workflow with a custom system?",
      }
    }

    // Problem: Hospital, Clinic, OPD rush, bed occupancy, lost reports
    if (
      q.includes('hospital') ||
      q.includes('clinic') ||
      q.includes('hmis') ||
      q.includes('patient') ||
      q.includes('doctor') ||
      q.includes('opd') ||
      q.includes('ipd') ||
      q.includes('bed') ||
      q.includes('pathology') ||
      q.includes('lab report')
    ) {
      return {
        text: "Please don't worry! Managing patient rush across OPD, IPD, lab, and pharmacy without integrated telemetry can easily overwhelm hospital staff.\n\nAs the IT & Software Head at SBH Group of Hospital in Raipur, Naman Mishra engineered an end-to-end HMIS platform designed for 24/7 reliability (99.9% uptime):\n\n• Centralized digital OPD registration & queue display\n• Real-time ward & bed occupancy tracking\n• Integrated diagnostic lab (LIS) with automated digital report delivery\n• Hospital pharmacy inventory & stock alerts\n• Cloud PACS radiology integration for instant X-Ray/CT scans\n\nWould you like to explore deploying an HMIS solution for your healthcare facility?",
      }
    }

    // Problem: Staff attendance, biometric sync, overtime calculation, HR friction
    if (
      q.includes('attendance') ||
      q.includes('biometric') ||
      q.includes('hrms') ||
      q.includes('payroll') ||
      q.includes('salary') ||
      q.includes('shift') ||
      q.includes('overtime') ||
      q.includes('leave')
    ) {
      return {
        text: "Please don't worry! Manual attendance logs, shift rotation disputes, and multi-day Excel salary calculations waste massive administrative hours.\n\nNaman Mishra builds real-time Biometric-to-Cloud HRMS sync architectures:\n\n• Direct biometric machine data synchronization over LAN & Cloud\n• Automated multi-shift rotations (day, night, emergency)\n• Precise overtime (OT) and deduction calculations\n• 1-click zero-error salary slip generation with bank export\n\nThis saves over 90% of HR administrative time across 100+ staff facilities.",
      }
    }

    // Problem: Repetitive tasks, lead loss, manual data entry, customer follow-up
    if (
      q.includes('lead') ||
      q.includes('follow up') ||
      q.includes('data entry') ||
      q.includes('manual work') ||
      q.includes('repetitive') ||
      q.includes('loss') ||
      q.includes('crm')
    ) {
      return {
        text: "Please don't worry! Manual lead follow-up and data entry cause significant business drop-offs and operational fatigue.\n\nWe design autonomous AI workflows that run 24/7 in the background:\n\n• Instant multi-channel inquiry capture (Web, WhatsApp, Email)\n• Autonomous AI qualification and smart classification\n• Automated CRM synchronization (Zoho, HubSpot, Google Sheets, SQL)\n• Triggered personalized email & notification workflows via n8n & Make\n\nYour team only handles pre-qualified high-intent opportunities.",
      }
    }

    // Problem: Server crashes, data loss, network down, security concern
    if (
      q.includes('server') ||
      q.includes('crash') ||
      q.includes('data loss') ||
      q.includes('backup') ||
      q.includes('security') ||
      q.includes('virus') ||
      q.includes('ransomware') ||
      q.includes('network') ||
      q.includes('firewall')
    ) {
      return {
        text: "Please don't worry! Unstable servers and data vulnerabilities can halt business operations unexpectedly.\n\nNaman Mishra designs enterprise infrastructure engineered for zero data loss:\n\n• Windows Server 2025 with Active Directory role-based access\n• Automated redundant off-site cryptographic backups\n• Hardware RAID arrays and high-availability failover topology\n• Enterprise firewall and VPN perimeter defense\n\nWould you like an infrastructure audit or backup system setup?",
      }
    }

    // -------------------------------------------------------------
    // 4. WORLD-CLASS AI KNOWLEDGE (Which AI is best? How does AI work?)
    // -------------------------------------------------------------
    if (
      q.includes('which ai') ||
      q.includes('kaun sa ai') ||
      q.includes('best ai') ||
      q.includes('model') ||
      q.includes('claude') ||
      q.includes('gemini') ||
      q.includes('chatgpt') ||
      q.includes('deepseek') ||
      q.includes('llm') ||
      q.includes('ollama') ||
      q.includes('how ai work') ||
      q.includes('kaise kam')
    ) {
      return {
        text: "Here is an objective enterprise breakdown of today's best AI models and their ideal use cases:\n\n1. Claude 3.7 Sonnet / 3.5: Best-in-class for software code generation, deep mathematical reasoning, and complex multi-step tool use.\n\n2. Google Gemini 2.0 Flash / Pro: Supreme multimodal capabilities (native audio, video, images) with an industry-leading 2-Million token context window and near-zero latency.\n\n3. OpenAI GPT-4o: Versatile all-round foundation model, excellent for natural conversational customer support and vision analysis.\n\n4. DeepSeek R1 / V3: State-of-the-art open-weights reasoning model offering exceptional performance at a fraction of compute cost.\n\n5. Local Private LLMs (Ollama / vLLM with Llama 3.3): Essential for hospitals, clinics, and banks where sensitive patient or financial data must never leave your private server.\n\nNaman Mishra connects these foundation models to your private databases and APIs using LangChain, LangGraph, and n8n to build autonomous enterprise agents.",
      }
    }

    // General AI Automations Query
    if (q.includes('ai automation') || q.includes('agentic') || q.includes('agent') || q.includes('automation kya')) {
      return {
        text: "AI Automation goes far beyond standard chatbots. We build Autonomous Agentic Workflows that take action on behalf of your business:\n\n• Intelligent Customer Intake: AI reads incoming inquiries, extracts key fields, and routes them automatically.\n• Document Synthesis: Extracting structured data from PDFs, invoices, and medical test reports.\n• System Synchronization: Syncing databases, ERPs, CRMs, and email gateways without human intervention.\n• Multi-Model Pipelines: Pairing Gemini for quick vision processing with Claude for deep reasoning.\n\nThis typically reduces repetitive operational workload by 60% to 80%.",
      }
    }

    // -------------------------------------------------------------
    // 5. ABOUT NAMAN MISHRA & EXPERIENCE
    // -------------------------------------------------------------
    if (
      q.includes('who is') ||
      q.includes('kaun hai') ||
      q.includes('about naman') ||
      q.includes('profile') ||
      q.includes('credentials') ||
      q.includes('experience') ||
      q.includes('naman mishra')
    ) {
      return {
        text: "Naman Mishra is a distinguished IT & Software Head based in Raipur, Chhattisgarh, India, and the Founder of NM iNfotech.\n\n• Current Role: Leading IT & Software Infrastructure at SBH Group of Hospital.\n• Experience: 10+ years of active production engineering.\n• Credentials: 40+ professional industry certifications.\n• Specializations: Enterprise Connected Systems, Hospital HMIS, AI Automation & Agentic Pipelines, Full-Stack Software Engineering, and Biometric HRMS.\n\nHe specializes in building resilient software that withstands high operational load.",
      }
    }

    // Tech Stack & Development capabilities
    if (
      q.includes('tech stack') ||
      q.includes('technology') ||
      q.includes('languages') ||
      q.includes('react') ||
      q.includes('node') ||
      q.includes('coding') ||
      q.includes('development') ||
      q.includes('software engineering')
    ) {
      return {
        text: "Naman Mishra architects systems using a proven, modern enterprise tech stack:\n\n• Frontend: React 19, TypeScript, Next.js, Tailwind CSS, Vite\n• Backend: Node.js, Express, C# .NET Core, Python (FastAPI/Django)\n• Databases: Microsoft SQL Server, PostgreSQL, MongoDB, Redis\n• AI & Agents: LangChain, LangGraph, Claude API, Gemini API, Ollama\n• Infrastructure: Windows Server 2025, Active Directory, Docker, Linux, Cloudflare\n\nEvery project includes clean modular architecture, automated error boundaries, and high security.",
      }
    }

    // Location / Service Area
    if (
      q.includes('location') ||
      q.includes('raipur') ||
      q.includes('chhattisgarh') ||
      q.includes('office') ||
      q.includes('address') ||
      q.includes('kahan')
    ) {
      return {
        text: "Naman Mishra is headquartered in Raipur, Chhattisgarh, India.\n\nHe provides on-site infrastructure and software leadership across Raipur, Bhilai, Durg, Bilaspur, and Chhattisgarh, as well as remote enterprise development across India and globally.",
      }
    }

    // Contact details
    if (
      q.includes('contact') ||
      q.includes('email') ||
      q.includes('phone') ||
      q.includes('reach') ||
      q.includes('call')
    ) {
      return {
        text: "You can consult directly with Naman Mishra via official email:\n\n📧 Official Email: info@namanmishra.in\n🌐 Website: https://namanmishra.in\n\nYou can also submit your project requirement right here in this chat by typing 'Request Consultation'!",
      }
    }

    // Greetings
    if (
      q.includes('hello') ||
      q.includes('hi') ||
      q.includes('hey') ||
      q.includes('namaste') ||
      q.includes('good morning') ||
      q.includes('good evening')
    ) {
      return {
        text: "Hello! Welcome to Naman Mishra's technology portal.\n\nHow can I assist you today? You can ask about our Hospital HMIS, AI Automations, Custom Software, or describe any technical problem your business is trying to solve.",
      }
    }

    // -------------------------------------------------------------
    // 6. GENERAL INTELLIGENT FALLBACK (Helpful, reassuring, open)
    // -------------------------------------------------------------
    return {
      text: "I understand! Whether you are dealing with operational friction, looking for custom software, or want to explore how modern AI models can automate your workflows, Naman Mishra's team can help.\n\nPlease describe your requirement or problem in a few words, or type 'Request Consultation' to connect directly with Naman via email.",
    }
  }

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input
    if (!query.trim()) return

    const userMessage: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }

    setMessages((prev) => [...prev, userMessage])
    if (!textToSend) setInput('')
    setIsTyping(true)

    // Thoughtful response delay
    setTimeout(async () => {
      const response = await generateAIResponse(query)

      const botMessage: Message = {
        id: `bot-${Date.now()}`,
        sender: 'bot',
        text: response.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }

      setMessages((prev) => [...prev, botMessage])
      setIsTyping(false)
    }, 450)
  }

  return (
    <>
      {/* Floating Trigger Button (Bottom-Right) */}
      <div className="fixed bottom-6 right-6 z-40">
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="relative group p-4 rounded-full bg-[#1b2621] text-white shadow-2xl border border-white/20 flex items-center justify-center focus:outline-none"
          aria-label={isOpen ? 'Close AI Assistant' : 'Open AI Assistant'}
        >
          {/* Ambient glowing ring in terracotta */}
          <div className="absolute -inset-1 rounded-full bg-gradient-to-tr from-[#e85429] to-[#ff7b54] opacity-75 blur-sm group-hover:opacity-100 transition-opacity animate-pulse" />

          <div className="relative z-10 flex items-center gap-2">
            {isOpen ? <X size={22} /> : <MessageSquare size={22} className="text-white" />}
          </div>

          {/* Active Status Badge */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#e85429] opacity-75" />
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-[#e85429] border-2 border-white" />
            </span>
          )}
        </motion.button>
      </div>

      {/* Chat Window Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-20 sm:bottom-24 right-3 sm:right-6 z-50 w-[calc(100vw-1.5rem)] sm:w-[410px] h-[540px] max-h-[82vh] rounded-[28px] bg-white border border-black/10 shadow-2xl flex flex-col overflow-hidden text-[#16221b]"
          >
            {/* Header: Forest Olive & Terracotta Accent */}
            <div className="p-4 bg-[#1b2621] text-white flex items-center justify-between border-b border-white/10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-[#e85429] flex items-center justify-center text-white shadow-sm font-serif font-bold text-sm">
                  <Bot size={18} />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 border border-[#1b2621]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-serif font-bold text-white leading-tight">
                      Naman's AI Assistant
                    </span>
                    <Sparkles size={12} className="text-[#ff8c6d]" />
                  </div>
                  {/* Clean Online Badge without language clutter */}
                  <span className="text-[11px] text-emerald-300 font-medium tracking-wide flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Online
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => {
                    setMessages([
                      {
                        id: `reset-${Date.now()}`,
                        sender: 'bot',
                        text: 'Chat restarted! How can I help you today?',
                        time: 'Just now',
                      },
                    ])
                    setLeadStep('idle')
                  }}
                  className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  title="Reset Conversation"
                >
                  <RefreshCw size={14} />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="Close"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Message Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#edf2ee]">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line shadow-sm ${
                      m.sender === 'user'
                        ? 'bg-[#e85429] text-white rounded-tr-none'
                        : 'bg-white text-[#16221b] border border-black/5 rounded-tl-none font-normal'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[9px] text-[#566c60] mt-1 px-1">{m.time}</span>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-center gap-1.5 bg-white border border-black/5 px-3 py-2 rounded-2xl rounded-tl-none w-16 shadow-sm">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#e85429] animate-bounce" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#e85429] animate-bounce [animation-delay:0.2s]" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#e85429] animate-bounce [animation-delay:0.4s]" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Chips suggestions in English */}
            <div className="px-3 py-2 bg-white border-t border-black/5 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              {quickQuestions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="px-2.5 py-1 rounded-full bg-[#edf2ee] hover:bg-[#e1e9e3] text-[#44584d] text-[10px] font-medium whitespace-nowrap transition-colors border border-black/5"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input Bar in English */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleSend()
              }}
              className="p-2.5 bg-white border-t border-black/10 flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                placeholder={
                  leadStep === 'awaiting_name'
                    ? 'Enter your full name...'
                    : leadStep === 'awaiting_email'
                      ? 'Enter your work email address...'
                      : leadStep === 'awaiting_details'
                        ? 'Describe your requirement or problem...'
                        : 'Ask anything about technology, software, or AI...'
                }
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-1 px-3.5 py-2 rounded-full bg-[#edf2ee] border border-black/5 text-xs text-[#16221b] placeholder:text-[#566c60]/60 focus:outline-none focus:border-[#e85429]"
              />
              <button
                type="submit"
                disabled={!input.trim()}
                className="w-9 h-9 rounded-full bg-[#e85429] hover:bg-[#d53d15] disabled:opacity-40 text-white flex items-center justify-center shadow-md transition-all shrink-0"
                aria-label="Send Message"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default AIChatbot
