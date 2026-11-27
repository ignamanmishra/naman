import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import {
  Search, Sparkles, Terminal, Video, MessageSquare,
  Monitor, CheckCircle2, XCircle, ArrowUpRight,
  Code2, ExternalLink, ShieldAlert
} from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

interface ToolItem {
  name: string
  category: string
  desc: string
  bestFor: string
  whoShouldUse: string
  link: string
  pricing: string
}

const AI_TOOLS_DATA: ToolItem[] = [
  {
    name: 'Claude (Anthropic)',
    category: 'AI Assistants',
    desc: 'Advanced reasoning, long-context document analysis (up to 200k tokens), structured coding, and nuanced writing.',
    bestFor: 'Deep research, architecture design, document parsing, complex coding',
    whoShouldUse: 'Developers, executives, researchers, analysts',
    link: 'https://claude.ai',
    pricing: 'Free tier / Pro / API',
  },
  {
    name: 'ChatGPT (OpenAI)',
    category: 'AI Assistants',
    desc: 'Versatile conversational assistant with web search, data analysis, voice interaction, and reasoning models.',
    bestFor: 'Brainstorming, drafting, quick queries, data exploration',
    whoShouldUse: 'General knowledge workers, writers, managers, developers',
    link: 'https://chatgpt.com',
    pricing: 'Free tier / Plus / API',
  },
  {
    name: 'Google Gemini',
    category: 'AI Assistants',
    desc: 'Multimodal foundation model tightly integrated with Google Workspace, YouTube search, and large context windows.',
    bestFor: 'Google ecosystem integration, multimodal video/audio analysis',
    whoShouldUse: 'Workspace users, researchers, digital teams',
    link: 'https://gemini.google.com',
    pricing: 'Free tier / Advanced / API',
  },
  {
    name: 'Perplexity AI',
    category: 'AI Assistants',
    desc: 'AI-driven conversational answer engine that pairs web search with immediate footnote citations and source links.',
    bestFor: 'Fact-checked research, market intelligence, current news',
    whoShouldUse: 'Researchers, students, journalists, technical leads',
    link: 'https://perplexity.ai',
    pricing: 'Free tier / Pro',
  },
  {
    name: 'NotebookLM (Google)',
    category: 'AI Assistants',
    desc: 'Grounded research assistant that reasons strictly over user-uploaded PDF documents and notes with audio overviews.',
    bestFor: 'Study guides, executive dossier synthesis, document grounding',
    whoShouldUse: 'Students, doctors, lawyers, project managers',
    link: 'https://notebooklm.google.com',
    pricing: 'Free',
  },
  {
    name: 'Midjourney',
    category: 'Image & Design',
    desc: 'High-aesthetic generative visual platform with fine control over styling, lighting, camera perspectives, and aspect ratios.',
    bestFor: 'Concept art, editorial visuals, photorealistic mockups',
    whoShouldUse: 'Designers, art directors, creative agencies',
    link: 'https://midjourney.com',
    pricing: 'Paid subscription',
  },
  {
    name: 'Adobe Firefly',
    category: 'Image & Design',
    desc: 'Commercially safe generative AI models embedded directly inside Photoshop, Illustrator, and web apps.',
    bestFor: 'Commercial creative work, generative fill, vector recoloring',
    whoShouldUse: 'Professional designers, marketers, brand teams',
    link: 'https://firefly.adobe.com',
    pricing: 'Freemium / Included in Creative Cloud',
  },
  {
    name: 'Canva AI (Magic Studio)',
    category: 'Image & Design',
    desc: 'User-friendly design suite with AI image creation, background removal, template generation, and copy translation.',
    bestFor: 'Social media graphics, slide presentations, quick promotional assets',
    whoShouldUse: 'Small business owners, social media managers, non-designers',
    link: 'https://canva.com',
    pricing: 'Freemium / Pro',
  },
  {
    name: 'Runway (Gen-3 Alpha)',
    category: 'Video Generation',
    desc: 'High-fidelity cinematic video generation platform supporting text-to-video, image-to-video, and camera motion controls.',
    bestFor: 'Cinematic b-roll, visual effects, creative storyboarding',
    whoShouldUse: 'Video editors, filmmakers, creative directors',
    link: 'https://runwayml.com',
    pricing: 'Freemium / Subscription',
  },
  {
    name: 'HeyGen',
    category: 'Video Generation',
    desc: 'AI video generation platform featuring studio-grade realistic digital avatars, multi-language lip-sync, and screen recordings.',
    bestFor: 'Product explainer videos, localized corporate training, marketing clips',
    whoShouldUse: 'Course creators, enterprise trainers, marketing teams',
    link: 'https://heygen.com',
    pricing: 'Freemium / Paid credits',
  },
  {
    name: 'Descript',
    category: 'Video Generation',
    desc: 'Text-based audio/video editor where editing the generated transcript automatically edits the underlying media.',
    bestFor: 'Podcast production, YouTube editing, filler word removal',
    whoShouldUse: 'Podcasters, video creators, educators',
    link: 'https://descript.com',
    pricing: 'Freemium / Subscription',
  },
  {
    name: 'ElevenLabs',
    category: 'Audio & Voice',
    desc: 'Leading neural speech synthesis providing ultra-realistic expressive voiceovers, voice cloning, and audio dubbing.',
    bestFor: 'Narration, audiobooks, automated video voiceovers, character voices',
    whoShouldUse: 'Content creators, accessibility engineers',
    link: 'https://elevenlabs.io',
    pricing: 'Freemium / Tiered plans',
  },
  {
    name: 'Cursor',
    category: 'Coding & Developer',
    desc: 'AI-first code editor forked from VS Code with deep codebase-wide indexing, multi-file edits, and inline chat generation.',
    bestFor: 'Rapid full-stack development, refactoring, codebase search',
    whoShouldUse: 'Software engineers, full-stack developers',
    link: 'https://cursor.com',
    pricing: 'Freemium / Pro',
  },
  {
    name: 'GitHub Copilot',
    category: 'Coding & Developer',
    desc: 'Contextual code autocomplete and conversational coding assistant embedded into VS Code, JetBrains, and Visual Studio.',
    bestFor: 'Boilerplate acceleration, unit test drafting, function completion',
    whoShouldUse: 'Developers, enterprise engineering teams',
    link: 'https://github.com/features/copilot',
    pricing: 'Subscription',
  },
  {
    name: 'n8n',
    category: 'Workflow Automation',
    desc: 'Fair-code workflow automation tool with native support for self-hosting, AI agent nodes, LangChain, and API connectors.',
    bestFor: 'Self-hosted secure business automation, AI multi-agent workflows',
    whoShouldUse: 'DevOps, systems integrators, technical founders',
    link: 'https://n8n.io',
    pricing: 'Open-source / Cloud tier',
  },
  {
    name: 'Make (formerly Integromat)',
    category: 'Workflow Automation',
    desc: 'Visual automation builder with granular data manipulation, routers, and hundreds of prebuilt application webhooks.',
    bestFor: 'Multi-step visual API integrations, CRM synchronization',
    whoShouldUse: 'Operations managers, marketing automation leads',
    link: 'https://make.com',
    pricing: 'Freemium / Tiered',
  },
]

export const KnowledgeHub: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'tools' | 'video' | 'prompt' | 'guidelines' | 'python' | 'react' | 'windows'>('tools')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = ['All', 'AI Assistants', 'Image & Design', 'Video Generation', 'Audio & Voice', 'Coding & Developer', 'Workflow Automation']

  const filteredTools = useMemo(() => {
    return AI_TOOLS_DATA.filter((tool) => {
      const matchesSearch =
        tool.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.desc.toLowerCase().includes(searchTerm.toLowerCase()) ||
        tool.bestFor.toLowerCase().includes(searchTerm.toLowerCase())

      const matchesCat = selectedCategory === 'All' || tool.category === selectedCategory
      return matchesSearch && matchesCat
    })
  }, [searchTerm, selectedCategory])

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-10">
        <SectionHeading
          label="EDUCATIONAL RESOURCES"
          title="Technology & AI Knowledge Hub"
          subtitle="Curated directory of industry AI tools, practical automation roadmaps, coding guides, and operational Windows troubleshooting."
        />

        {/* Navigation Tabs in soft capsule style */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 border-b border-black/5 no-scrollbar">
          {[
            { id: 'tools', label: 'AI Tools Directory', icon: <Sparkles size={15} /> },
            { id: 'video', label: 'How to Make an AI Video', icon: <Video size={15} /> },
            { id: 'prompt', label: 'Prompt Engineering Guide', icon: <MessageSquare size={15} /> },
            { id: 'guidelines', label: 'AI Content Do’s & Don’ts', icon: <ShieldAlert size={15} /> },
            { id: 'python', label: 'Python & Programming Roadmap', icon: <Terminal size={15} /> },
            { id: 'react', label: 'React + TypeScript Guide', icon: <Code2 size={15} /> },
            { id: 'windows', label: 'Windows Shortcuts & Fixes', icon: <Monitor size={15} /> },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#1b2621] text-white shadow-md'
                  : 'bg-white text-[#44584d] hover:bg-black/5 border border-black/5'
              }`}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab 1: AI Tools Directory */}
        {activeTab === 'tools' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
              <div className="relative flex-1 max-w-md">
                <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-black/40" />
                <input
                  type="text"
                  placeholder="Search tools or use cases..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white border border-black/10 text-xs sm:text-sm text-[#16221b] placeholder:text-black/40 focus:outline-none focus:border-[#e85429] shadow-sm transition-all"
                />
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-1.5 rounded-full font-medium transition-all whitespace-nowrap ${
                      selectedCategory === cat
                        ? 'bg-[#e85429] text-white'
                        : 'bg-white text-[#44584d] border border-black/5 hover:bg-black/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool, idx) => (
                <motion.div
                  key={idx}
                  layout
                  className="rounded-[32px] bg-white p-7 shadow-md border border-black/5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#e85429] px-2.5 py-0.5 rounded-full bg-[#e85429]/10 font-bold">
                          {tool.category}
                        </span>
                        <h4 className="text-xl font-serif font-bold text-[#16221b] mt-2">{tool.name}</h4>
                      </div>
                      <a
                        href={tool.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full bg-[#edf2ee] hover:bg-[#dce5df] text-[#16221b] transition-colors"
                        title="Visit official website"
                      >
                        <ExternalLink size={14} />
                      </a>
                    </div>
                    <p className="text-xs text-[#566c60] leading-relaxed mb-4">{tool.desc}</p>
                    <div className="space-y-1.5 text-xs pt-3 border-t border-black/5">
                      <div>
                        <span className="text-black/40 font-semibold block text-[10px] uppercase">Best For:</span>
                        <span className="text-[#16221b]">{tool.bestFor}</span>
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 pt-3 border-t border-black/5 flex items-center justify-between text-[11px] text-[#566c60]">
                    <span>{tool.pricing}</span>
                    <a
                      href={tool.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[#e85429] hover:underline flex items-center gap-1 font-semibold"
                    >
                      <span>Website</span>
                      <ArrowUpRight size={12} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: How to Make an AI Video */}
        {activeTab === 'video' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Step-by-Step Educational Guide
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              10-Step Professional AI Video Production Workflow
            </h3>
            <div className="space-y-4">
              {[
                { step: '01', title: 'Define Objective, Audience & Platform', desc: 'Determine the single core takeaway, platform aspect ratio (9:16 for Reels/Shorts, 16:9 for YouTube/Web), and expected retention curve.' },
                { step: '02', title: 'Research & Fact-Checking', desc: 'Verify factual claims before writing the script. Never rely on hallucinations for medical, financial, or statistical claims.' },
                { step: '03', title: 'Scriptwriting with Strong 3-Second Hook', desc: 'Draft a conversational script. Use Claude or ChatGPT for structure, but edit with a human voice. Target 130-150 spoken words per minute.' },
                { step: '04', title: 'Scene-by-Scene Storyboard & Shot List', desc: 'Break the script into 3-5 second visual beats. Plan visual metaphors, on-screen text emphasis, and camera motion cues.' },
                { step: '05', title: 'Visual Generation with Rights-Cleared Assets', desc: 'Generate visuals with Midjourney, Firefly, or Runway Gen-3. Ensure all prompts use licensed or commercial-use terms.' },
                { step: '06', title: 'Synthetic Voiceover with Ethical Consent', desc: 'Generate high-clarity voiceovers with ElevenLabs or Descript. Only use commercial stock voices or your own verified voice clone.' },
                { step: '07', title: 'Timeline Assembly & Sound Design', desc: 'Assemble in Premiere Pro, CapCut, or DaVinci Resolve. Layer ambient background music and SFX at -18dB to keep voice audible.' },
                { step: '08', title: 'Kinetic Subtitles & Highlight Animations', desc: 'Add legible animated subtitles (70%+ of mobile viewers watch on mute). Check text contrast against bright video backgrounds.' },
                { step: '09', title: 'Synthetic Media Compliance Review', desc: 'Comply with YouTube, Meta, and TikTok synthetic media disclosure guidelines by tagging content as "Altered or Synthetic Media".' },
                { step: '10', title: 'Publishing, Analytics & Retention Optimization', desc: 'Track 3-second view rate and average watch percentage. Iterate your opening hooks based on audience retention graphs.' },
              ].map((item, i) => (
                <div key={i} className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 items-start">
                  <span className="text-xl font-serif font-bold text-[#ff8c6d] shrink-0">{item.step}</span>
                  <div>
                    <h5 className="text-sm font-bold text-white mb-1">{item.title}</h5>
                    <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 3: Prompt Engineering */}
        {activeTab === 'prompt' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Practical Framework
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Anatomy of a Production-Ready AI Prompt
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { label: 'Role & Persona', tip: 'Define the expert persona, years of experience, and perspective (e.g. "Senior React Architect").' },
                { label: 'Context & Background', tip: 'Provide operational boundaries, technology versions, and target business audience.' },
                { label: 'Objective & Scope', tip: 'State exactly what must be produced and what must be explicitly excluded.' },
                { label: 'Input Constraints', tip: 'Provide raw data or source texts inside clear delimiters like triple backticks.' },
                { label: 'Output Schema', tip: 'Demand strict JSON, Markdown tables, or ordered checklists instead of freeform prose.' },
                { label: 'Few-Shot Examples', tip: 'Include 1-2 examples of ideal input-output pairs to anchor formatting and tone.' },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <h5 className="text-sm font-bold text-[#ff8c6d] mb-1">{item.label}</h5>
                  <p className="text-xs text-white/70 leading-relaxed">{item.tip}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 4: Guidelines */}
        {activeTab === 'guidelines' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Ethical Standards
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              AI Content: Professional Do’s and Don’ts
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2">
                  <CheckCircle2 size={16} />
                  <span>What You MUST Do</span>
                </h4>
                <ul className="space-y-2 text-xs text-white/75 leading-relaxed">
                  <li>&bull; <strong className="text-white">Verify Facts:</strong> Independently cross-check stats with official documentation.</li>
                  <li>&bull; <strong className="text-white">Add Original Value:</strong> Augment drafts with personal case studies and lessons.</li>
                  <li>&bull; <strong className="text-white">Disclose Synthetic Assets:</strong> Tag AI avatars and voices to foster audience trust.</li>
                  <li>&bull; <strong className="text-white">Respect Privacy:</strong> Keep customer PII and API keys out of prompts.</li>
                </ul>
              </div>
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-3">
                <h4 className="text-sm font-bold text-red-400 flex items-center gap-2">
                  <XCircle size={16} />
                  <span>What You MUST NOT Do</span>
                </h4>
                <ul className="space-y-2 text-xs text-white/75 leading-relaxed">
                  <li>&bull; <strong className="text-white">Never Impersonate:</strong> Do not clone voices of real individuals without signed consent.</li>
                  <li>&bull; <strong className="text-white">Do Not Spam Search Engines:</strong> Avoid bulk generating hundreds of low-quality pages.</li>
                  <li>&bull; <strong className="text-white">Never Guarantee #1 Rankings:</strong> Avoid making claims about guaranteed Google rankings.</li>
                  <li>&bull; <strong className="text-white">Do Not Trust Math Blindly:</strong> LLMs generate token sequences, not calculations.</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* Tab 5: Python */}
        {activeTab === 'python' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Developer Roadmap
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Python for Business Automation: Practical Learning Path
            </h3>
            <div className="space-y-3">
              {[
                { stage: 'Stage 1: Core Fundamentals', topics: 'Python syntax, variables, lists, dictionaries, functions, exception handling, and virtual environments.' },
                { stage: 'Stage 2: File & Spreadsheet Automation', topics: 'Working with CSV, Excel (pandas, openpyxl), PDF extraction, and automated file renaming.' },
                { stage: 'Stage 3: APIs & Web Requests', topics: 'Using requests to fetch endpoints, parse JSON responses, handle rate limits, and push webhooks.' },
                { stage: 'Stage 4: Databases & SQL Pipelines', topics: 'Connecting to PostgreSQL and SQL Server using psycopg2 or SQLAlchemy, running queries, and automated backups.' },
                { stage: 'Stage 5: AI & Agentic Orchestration', topics: 'Calling OpenAI and Anthropic APIs, generating structured outputs with Pydantic, and building n8n nodes.' },
              ].map((s, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <h5 className="text-sm font-bold text-[#ff8c6d] mb-1">{s.stage}</h5>
                  <p className="text-xs text-white/70 leading-relaxed">{s.topics}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 6: React + TS */}
        {activeTab === 'react' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              Frontend Architecture
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Modern React + TypeScript (.tsx) Architecture
            </h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { title: 'Strict Component Typing', desc: 'Define explicit interfaces for Component Props and avoid any. Use discriminated unions for complex loading states.' },
                { title: 'Custom Hooks for Business Logic', desc: 'Isolate data fetching, local storage syncing, and state machines inside reusable hooks like useAuth.' },
                { title: 'Controlled Form State & Validation', desc: 'Pair controlled components with lightweight schema validators to catch format errors before server submission.' },
                { title: 'Accessible Semantics & Focus Control', desc: 'Ensure interactive modals trap focus, handle Escape key dismissals, and maintain high-contrast color ratios.' },
              ].map((item, i) => (
                <div key={i} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <h5 className="text-sm font-bold text-[#ff8c6d] mb-1">{item.title}</h5>
                  <p className="text-xs text-white/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 7: Windows */}
        {activeTab === 'windows' && (
          <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl space-y-6 max-w-4xl mx-auto">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold">
              IT Infrastructure Support
            </span>
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Windows Shortcuts &amp; Diagnostic Fixes
            </h3>
            <div className="grid sm:grid-cols-3 gap-3">
              {[
                { key: 'Win + E', action: 'File Explorer' },
                { key: 'Win + I', action: 'Settings' },
                { key: 'Win + L', action: 'Lock Screen' },
                { key: 'Win + R', action: 'Run Dialog' },
                { key: 'Win + Shift + S', action: 'Screen Snip' },
                { key: 'Ctrl + Shift + Esc', action: 'Task Manager' },
              ].map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
                  <kbd className="px-2 py-0.5 rounded bg-black/40 border border-white/20 font-mono text-xs text-[#ff8c6d]">{s.key}</kbd>
                  <span className="text-xs text-white/80">{s.action}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
