# Ngage Brand Readiness Index

A 12-dimension brand assessment tool for Ngage Media Global. Built with Next.js 14, TypeScript, and Tailwind CSS.

---

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.local.example .env.local
```

Open `.env.local` and add your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

> Get your API key at [console.anthropic.com](https://console.anthropic.com)
> The tool works without this — it falls back to a smart template response.

### 3. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + metadata
│   ├── page.tsx            # Main orchestrator (screen state)
│   ├── globals.css         # Brand tokens + global styles
│   └── api/
│       └── analyse/
│           └── route.ts    # API route → Claude AI analysis
│
├── components/
│   ├── Header.tsx          # Fixed top nav
│   ├── Landing.tsx         # Landing screen + version cards
│   ├── Intake.tsx          # Intake form
│   ├── Quiz.tsx            # Question screen
│   ├── Loading.tsx         # Animated loading screen
│   ├── Results.tsx         # Score, breakdown, AI analysis, CTAs
│   └── ui/
│       └── index.tsx       # Reusable UI primitives
│
└── data/
    └── assessment.ts       # All questions, dimensions, scoring logic
```

---

## Customisation

### Adding or editing questions
All 24 questions live in `src/data/assessment.ts` inside `ALL_QUESTIONS`.
Each question has: `dim`, `text`, `context` (optional), and `options` (4 choices, scored 0–3).

### Changing dimension weights
Edit the `weight` field in the `DIMS` array in `src/data/assessment.ts`.
Weights must sum to `1.0`.

### Adding a new dimension
1. Add the dimension to `DIMS` in `assessment.ts`
2. Add 2 questions with matching `dim` id to `ALL_QUESTIONS`
3. Add an action entry to `ACTIONS`
4. Rebalance all weights to sum to 1.0

### Brand colours
All brand tokens are in `src/app/globals.css` as CSS custom properties and in `tailwind.config.ts`.

---

## Deployment

### Netlify
```bash
npm run build
# Deploy the .next folder, or connect your Git repo to Netlify
```

### Vercel (recommended)
```bash
npm install -g vercel
vercel
```
Add `ANTHROPIC_API_KEY` in your Vercel project environment variables.

### Vercel one-click
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## Production checklist

- [ ] Set `ANTHROPIC_API_KEY` in your deployment environment
- [ ] Connect email capture in `Results.tsx` to your CRM (Mailchimp, Brevo, etc.)
- [ ] Update `metadata` in `layout.tsx` with your real domain
- [ ] Add your Ngage logo to `/public/logo.svg` and update `Header.tsx`

---

## Tech stack

- [Next.js 14](https://nextjs.org) — App Router
- [TypeScript](https://typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Framer Motion](https://framer.com/motion) — available for animations
- [Claude API](https://docs.anthropic.com) — AI analysis via `claude-sonnet-4-6`

---

Built by Ngage Media Global · Brand Readiness Index · 2026
