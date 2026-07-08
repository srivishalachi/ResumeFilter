# 🚀 Resume Filter AI

> AI-powered resume analysis and optimization tool built with Next.js and Google Gemini

[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-06B6D4?logo=tailwindcss)](https://tailwindcss.com/)
[![Gemini AI](https://img.shields.io/badge/Gemini-1.5%20Flash-4285F4?logo=google)](https://ai.google.dev/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-black?logo=vercel)](https://vercel.com/)

## ✨ Features

- **📊 ATS Score** — Get a 0-100 ATS compatibility score with breakdown
- **🧩 Skill Gap Analysis** — Discover missing skills by priority (high/medium/low)
- **⚠️ Content Cleanup** — Identify irrelevant content that hurts your chances
- **💡 Smart Improvements** — Role-specific suggestions tailored to your target job
- **✍️ AI Bullet Rewrites** — Gemini rewrites your bullets using STAR format + metrics
- **🌙 Dark/Light Mode** — Beautiful glassmorphism UI with animated gradients
- **📄 PDF & Image Support** — Upload PDF (pdf-parse) or image resume (Tesseract OCR)

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Animation | Framer Motion |
| AI | Google Gemini 1.5 Flash |
| PDF Parsing | pdf-parse |
| OCR | tesseract.js |
| Deployment | Vercel |

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/srivishalachi/ResumeFilter.git
cd ResumeFilter
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Edit `.env.local`:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

Get your API key from [Google AI Studio](https://aistudio.google.com/app/apikey)

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
resume-filter-ai/
├── app/
│   ├── page.tsx              # Landing page
│   ├── upload/page.tsx       # Upload & form UI
│   ├── result/page.tsx       # Results display
│   ├── layout.tsx            # Root layout
│   ├── globals.css           # Global styles
│   └── api/
│       └── analyze/route.ts  # AI analysis API
├── components/
│   ├── UploadBox.tsx         # Drag & drop upload
│   ├── ResultCard.tsx        # Animated result cards
│   ├── ScoreMeter.tsx        # Circular score meter
│   ├── Loader.tsx            # Loading animation
│   └── Navbar.tsx            # Navigation bar
└── lib/
    ├── gemini.ts             # Gemini API client
    ├── parser.ts             # PDF/Image text extraction
    ├── prompt.ts             # AI prompt builder
    └── types.ts              # TypeScript interfaces
```

## 🌐 Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/srivishalachi/ResumeFilter)

1. Push to GitHub
2. Import in [Vercel Dashboard](https://vercel.com/dashboard)
3. Add `GEMINI_API_KEY` in Environment Variables
4. Deploy!

## 📸 Screenshots

| Page | Description |
|------|-------------|
| Landing | Hero with features, stats, and how-it-works |
| Upload | Drag & drop with job role selector |
| Results | Score meters, tabbed analysis sections |

## 📄 License

MIT License — free to use and modify.

---

Built with 💜 by [Sri Vishalachi](https://github.com/srivishalachi)
