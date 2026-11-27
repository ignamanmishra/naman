# Naman Mishra — Official React + TypeScript Portfolio & AI Automation Website

A luxury, editorial-grade React 19 + TypeScript application for **Naman Mishra** — IT & Software Head at SBH Group of Hospital, Full Stack Developer, and AI Automation Specialist.

---

## 🎨 New Design System & Aesthetics (Inspired by Video Reference)

- **Palette Overhaul:**
  - **Canvas / Background:** Soft mineral sage cream (`#edf2ee` / `#e4ebe6`) with organic ambient warm terracotta glow (`#e85429`).
  - **Accents & Highlights:** Warm terracotta / burnt persimmon orange (`#e85429` / `#f15b2a`) and deep forest sage (`#1b2621` / `#44584d`).
  - **No Neon Gradients:** Purged all old dark navy, neon cyan, and purple colors.
- **Typography:**
  - **Headings:** High-contrast luxury editorial serif (**Playfair Display**).
  - **Body & Captions:** Clean, modern geometric sans (**Plus Jakarta Sans**).
  - **Technical Stack:** Monospace (**JetBrains Mono**).
- **Core Video Reference Effects:**
  1. **Hero Viewport Card:** Rounded card viewport (`rounded-[44px]`) blending warm terracotta into dark forest green, with floating frosted glass metric badges (`40+ Credentials`, `99.9% Uptime`) and an operational flow intensity slider.
  2. **Concentric 3D Radial Swirl:** Concentric rotating gradient rings with animated percentage counter ticking up to 94% smoothly.
  3. **Interactive Feature Carousel / Tabbed Slider:** Pill tab bar transitioning between rounded sage and terracotta feature cards with image thumbnails and serif typography.
  4. **Conversion Viewport Card:** Deep misty sage container with warm terracotta ambient light, editorial serif headline, frosted glass email pill input, and white rounded pill social badges.
  5. **Floating Capsule Navigation:** Capsule pill header floating at the top with active state pills and responsive full-screen mobile menu overlay.

---

## 🚀 Key Architectural Highlights

- **React 19 + TypeScript (`.tsx`) + Vite 8:** Zero compiler errors and ~2.0s production builds.
- **Strict Email-Only Contact Infrastructure:** Zero public WhatsApp buttons, phone numbers, or floating chat bubbles. All inquiries are securely processed through an encrypted serverless endpoint (`/api/contact`).
- **Dual Email Notification Automation:**
  - **Owner Notification:** Dispatches a structured, sanitized HTML email to `info@namanmishra.in` with reply-to headers and requirement details.
  - **Visitor Acknowledgement:** Dispatches a branded HTML acknowledgement email to the sender with a plain-text fallback.
- **Serverless Backend Ready:** Cloudflare Pages Function at `functions/api/contact.ts` plus a built-in local development middleware proxy in `vite.config.js` for seamless local testing.
- **Spam & Abuse Protection:** Built-in honeypot trap field, server-side regex validation, input sanitization, and Cloudflare Turnstile integration support.
- **Route-Level Code-Splitting (`React.lazy`):** Every route is lazy-loaded with lightweight chunk boundaries, yielding ultra-fast First Contentful Paint (FCP) and optimal Core Web Vitals.
- **Comprehensive Educational Knowledge Hub:** Searchable directory of verified AI tools, video production workflows, prompt engineering frameworks, Python automation roadmaps, and Windows troubleshooting recipes.

---

## 🛠️ Local Development & Build

```bash
# 1. Install dependencies
npm install

# 2. Start local development server (with built-in /api/contact mock)
npm run dev

# 3. Type check & production build
npm run build

# 4. Preview production build locally
npm run preview
```

---

## 🌐 Public Routes

- `/` — Homepage (Editorial Hero, Radial Swirl Counter, Feature Carousel, Conversion Card)
- `/about` — Professional Journey & Qualifications
- `/experience` — Career History with Live Tenure Counter (from 01 July 2025)
- `/skills` — Technical Skill Matrix
- `/ai-automation` (alias `/ai`) — AI Workflow Automation & Agentic Systems
- `/software-development` — Custom Software & Modern Web Apps
- `/healthcare-it` (alias `/healthcare`) — Hospital Systems & HMIS
- `/business-automation` (alias `/business`) — HRMS, Biometric Attendance & Payroll
- `/digital-growth` (alias `/digital-marketing`) — SEO, GEO, AEO & Analytics
- `/projects` — Project Gallery & Case Studies
- `/certifications` — Professional Credentials
- `/knowledge-hub` — Searchable AI Tools Directory & Educational Guides
- `/nminfotech` — NM iNfotech Business Services
- `/contact` — Email-Only Contact & Enquiry Form
- `/thank-you` — Form Submission Confirmation
- `/privacy-policy` — Data Privacy & Governance Policy
