import React from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, ArrowRight, CheckCircle2 } from 'lucide-react'
import { SectionHeading } from '../components/ui/SectionHeading'

export const AIAutomation: React.FC = () => {
  const aiSolutions = [
    {
      title: 'Agentic Workflows & Multi-Step Automation',
      desc: 'Orchestrating autonomous agents and multi-step tasks across APIs, databases, documents, and webhooks using n8n, Make, and Python middleware.',
      tags: ['n8n', 'Make', 'Python', 'MCP Connectors'],
    },
    {
      title: 'Claude AI & ChatGPT Business Integrations',
      desc: 'Integrating Anthropic Claude and OpenAI APIs into enterprise workflows for deep document extraction, medical/legal summarization, and support automation.',
      tags: ['Claude 3.7 / 3.5 Sonnet', 'OpenAI API', 'Structured Outputs'],
    },
    {
      title: 'Prompt Engineering & System Prompt Design',
      desc: 'Engineering robust, hallucination-resistant prompt architectures with few-shot examples, JSON schema constraints, and human-in-the-loop checkpoints.',
      tags: ['Schema Enforcement', 'System Prompts', 'Evaluation'],
    },
    {
      title: 'Automated Reporting & Data Intelligence',
      desc: 'Transforming messy operational databases and Excel sheets into executive summaries, automated trend insights, and daily email briefing digests.',
      tags: ['SQL Analysis', 'Automated Briefings', 'Data Pipelines'],
    },
  ]

  const practicalFramework = [
    {
      rule: '1. Human-in-the-Loop Safeguards',
      desc: 'High-impact actions (financial approvals, medical decisions, mass customer broadcasts) require explicit staff authorization before final execution.',
    },
    {
      rule: '2. Private & Encrypted Data Boundaries',
      desc: 'Confidential patient records, hospital financial figures, and employee PII are never fed into publicly unmonitored or unapproved model caches.',
    },
    {
      rule: '3. Measurable ROI Over Hype',
      desc: 'Every automation is scoped to solve a concrete business bottleneck — reducing manual hours, accelerating response times, or eliminating clerical errors.',
    },
    {
      rule: '4. Resilient Fallbacks',
      desc: 'Every AI agent workflow includes deterministic fallbacks so operations proceed without interruption even if a third-party LLM API experiences downtime.',
    },
  ]

  return (
    <div className="min-h-screen bg-[#edf2ee] py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <SectionHeading
          label="PRACTICE CAPABILITY"
          title="AI & Workflow Automation"
          subtitle="Connecting cutting-edge Large Language Models and intelligent agent frameworks with real-world business databases, systems, and teams."
        />

        {/* Hero Card */}
        <div className="rounded-[36px] bg-[#1b2621] text-white p-8 sm:p-12 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl">
            <span className="text-xs font-mono uppercase tracking-widest text-[#ff8c6d] font-semibold block mb-3">
              Pragmatic Business AI
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-normal text-white mb-4 leading-tight">
              Beyond chatbots: Embedding intelligence into core business operations.
            </h2>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed mb-8 font-light">
              Artificial Intelligence creates transformative value not through standalone conversational windows, but when seamlessly hooked into your core operational plumbing: your databases, inventory logs, CRM pipelines, and notification queues.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="px-6 py-3 rounded-full bg-[#e85429] hover:bg-[#d53d15] text-white font-semibold text-xs shadow-md transition-all"
              >
                Consult on AI Automation
              </Link>
              <Link
                to="/knowledge-hub"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 text-white font-medium text-xs border border-white/15 transition-all flex items-center gap-1.5"
              >
                <span>Explore AI Tools Directory</span>
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>

        {/* Solutions Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {aiSolutions.map((sol, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -4 }}
              className="p-8 rounded-[32px] bg-white border border-black/5 shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-2xl bg-[#edf2ee] border border-black/5 flex items-center justify-center mb-5">
                  <Sparkles size={18} className="text-[#e85429]" />
                </div>
                <h4 className="text-xl font-serif font-bold text-[#16221b] mb-3">{sol.title}</h4>
                <p className="text-xs text-[#566c60] leading-relaxed mb-6">{sol.desc}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-4 border-t border-black/5">
                {sol.tags.map((tag, idx) => (
                  <span key={idx} className="px-2.5 py-1 rounded-full bg-[#edf2ee] text-[10px] text-[#16221b] font-mono">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Governance */}
        <div className="rounded-[36px] bg-[#dce5df] p-8 sm:p-10 border border-black/5 shadow-md">
          <h3 className="text-2xl font-serif font-bold text-[#16221b] mb-6">Safe &amp; Accountable AI Deployment</h3>
          <div className="grid sm:grid-cols-2 gap-6">
            {practicalFramework.map((f, i) => (
              <div key={i} className="flex items-start gap-3">
                <CheckCircle2 size={18} className="text-[#e85429] mt-0.5 shrink-0" />
                <div>
                  <h5 className="text-sm font-bold text-[#16221b] mb-1">{f.rule}</h5>
                  <p className="text-xs text-[#566c60] leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
