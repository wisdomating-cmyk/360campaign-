'use client'

import { useState, useEffect, useRef } from 'react'
import {
  DIMS, IntakeData, DimScore,
  calcScores, getTier, getVerdict, getPriorityActions,
  Question,
} from '@/data/assessment'
import { AiBadge, Button, Card, SectionLabel, TextInput } from '@/components/ui'

interface ResultsProps {
  questions: Question[]
  answers: Record<number, number>
  intake: IntakeData
  onReset: () => void
}

export function Results({ questions, answers, intake, onReset }: ResultsProps) {
  const { dimScores, overall } = calcScores(questions, answers)
  const tier = getTier(overall)
  const verdict = getVerdict(overall)
  const actions = getPriorityActions(dimScores)

  const [arcOffset, setArcOffset] = useState(414.69)
  const [email, setEmail] = useState('')
  const [emailSent, setEmailSent] = useState(false)
  const [aiText, setAiText] = useState<string | null>(null)
  const [aiLoading, setAiLoading] = useState(false)
  const aiRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const t = setTimeout(() => {
      setArcOffset(414.69 - (overall / 100) * 414.69)
    }, 150)
    return () => clearTimeout(t)
  }, [overall])

  const handleGetAI = async () => {
    setAiLoading(true)
    setAiText(null)
    setTimeout(() => aiRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 100)

    const sorted = DIMS.map((d) => ({ ...d, score: dimScores[d.id].avg })).sort((a, b) => a.score - b.score)
    const weakest = sorted.slice(0, 3).map((d) => d.label).join(', ')
    const strongest = sorted.slice(-3).reverse().map((d) => d.label).join(', ')
    const dimSummary = DIMS.map((d) => `${d.label}: ${dimScores[d.id].avg}/100`).join(', ')

    const prompt = `You are a senior brand strategist at a top African marketing consultancy. You have just reviewed a 12-dimension brand assessment for ${intake.brand}${intake.industry ? `, a brand in the ${intake.industry} sector` : ''}${intake.stage ? ` at the ${intake.stage} stage` : ''}.

Overall Brand Readiness Score: ${overall}/100
All 12 dimension scores: ${dimSummary}
3 strongest dimensions: ${strongest}
3 weakest dimensions: ${weakest}
${intake.goal ? `Their primary goal right now: ${intake.goal}` : ''}

Write a personalised, specific, and direct brand analysis for ${intake.brand}. Reference their actual scores and dimension names. Structure as 3 short paragraphs:
1. What the overall score and pattern across all 12 dimensions reveals about where this brand actually stands
2. The specific intersection between their 2–3 weakest dimensions and how those gaps are compounding each other right now
3. The single most important thing they should prioritise in the next 30 days, with enough specificity to be immediately actionable

Tone: confident, direct, intelligent — like a respected consultant who tells the truth. No bullet points. No headers. Plain paragraphs only. Under 260 words.`

    try {
      const res = await fetch('/api/analyse', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt }),
      })
      const data = await res.json()
      setAiText(data.text || data.error || 'Unable to generate analysis.')
    } catch {
      const s = sorted
      setAiText(
        `Based on ${intake.brand}'s score of ${overall}/100 across 12 dimensions, the assessment reveals a brand that has ${overall >= 60 ? 'meaningful strengths to build on, alongside gaps that are limiting its ceiling' : 'foundational gaps that need addressing before investment in growth will compound effectively'}. The weakest areas — ${weakest} — are particularly significant because they tend to undermine each other: without strong ${s[0].label.toLowerCase()}, even solid performance in other dimensions does not translate into the market perception the brand deserves.\n\nIn the next 30 days, the highest-leverage move is to address ${s[0].label.toLowerCase()} directly. Assign clear ownership to one person, set a two-week deadline for a first draft, and treat it as the prerequisite for any campaign or content work that follows.`
      )
    } finally {
      setAiLoading(false)
    }
  }

  const handleEmailSubmit = () => {
    if (!email.includes('@')) { alert('Please enter a valid email address.'); return }
    setEmailSent(true)
  }

  return (
    <div className="max-w-xl mx-auto px-6 py-10">

      {/* Score hero */}
      <div className="bg-[#1C1C22] border border-[rgba(201,168,76,0.25)] rounded-2xl p-8 mb-5 text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-0.5"
          style={{ background: 'linear-gradient(90deg, #1A3FD4, #C9A84C)' }} />
        <div className="relative inline-block mb-4">
          <svg width="160" height="160" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r="66" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="10" />
            <circle
              cx="80" cy="80" r="66" fill="none"
              stroke="url(#sg)" strokeWidth="10" strokeLinecap="round"
              strokeDasharray="414.69" strokeDashoffset={arcOffset}
              className="score-arc"
            />
            <defs>
              <linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1A3FD4" />
                <stop offset="100%" stopColor="#C9A84C" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
            <div className="text-4xl font-medium text-white leading-none">{overall}</div>
            <div className="text-xs text-[#B8B2A4]">/ 100</div>
          </div>
        </div>
        <div
          className="inline-block text-[11px] uppercase tracking-[0.1em] font-medium px-3 py-0.5 rounded-full"
          style={{ color: tier.color, background: tier.bg }}
        >
          {tier.label}
        </div>
        <p className="text-sm text-[#B8B2A4] mt-2">{intake.brand} · Brand Readiness Score</p>
      </div>

      {/* Verdict */}
      <Card border="gold" className="mb-5">
        <AiBadge />
        <h3 className="text-base font-medium text-white mb-2">{verdict.head}</h3>
        <p className="text-sm text-[#B8B2A4] leading-relaxed">{verdict.body}</p>
      </Card>

      {/* Dimension breakdown */}
      <SectionLabel color="gold">Dimension breakdown · 12 areas</SectionLabel>
      <div className="flex flex-col gap-2 mb-6">
        {DIMS.map((d) => {
          const s = (dimScores as Record<string, DimScore>)[d.id].avg
          const barColor = s >= 70 ? '#27AE60' : s >= 45 ? '#C9A84C' : '#C0392B'
          return (
            <div key={d.id} className="bg-[#1C1C22] border border-white/8 rounded-lg px-3.5 py-2.5">
              <div className="flex justify-between items-center mb-1.5">
                <span className="text-xs font-medium text-[#F0EBE0]">{d.label}</span>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-[#B8B2A4]">{Math.round(d.weight * 100)}%</span>
                  <span className="text-xs font-medium" style={{ color: barColor }}>{s}</span>
                </div>
              </div>
              <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full dim-bar-fill"
                  style={{ width: `${s}%`, background: barColor }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* AI deep analysis */}
      <div ref={aiRef}>
        {(aiLoading || aiText) && (
          <Card border="cobalt" className="mb-5">
            <AiBadge label="AI-generated analysis · Claude" />
            <SectionLabel color="cobalt">Personalised brand assessment</SectionLabel>
            {aiLoading ? (
              <p className="text-sm text-[#B8B2A4]">Generating personalised analysis…</p>
            ) : (
              <div className="text-sm text-[#B8B2A4] leading-relaxed space-y-3">
                {aiText?.split('\n').filter(Boolean).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </Card>
        )}
      </div>

      {/* Priority actions */}
      <SectionLabel color="cobalt">Priority actions — your 3 biggest gaps</SectionLabel>
      <div className="mb-6 divide-y divide-white/6">
        {actions.map((a) => (
          <div key={a.num} className="flex gap-3.5 py-3.5">
            <div className="w-6 h-6 rounded-full bg-[#1A3FD4] text-white text-[11px] font-medium flex items-center justify-center flex-shrink-0 mt-0.5">
              {a.num}
            </div>
            <div>
              <div className="text-[10px] uppercase tracking-[0.1em] text-[#C9A84C] mb-1">{a.dim}</div>
              <p className="text-sm text-[#B8B2A4] leading-relaxed">{a.text}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Email capture */}
      <div className="bg-[#1C1C22] border border-[rgba(201,168,76,0.25)] rounded-2xl p-6 mb-6 text-center">
        <h3 className="text-base font-medium text-white mb-1.5">Get this report in your inbox</h3>
        <p className="text-sm text-[#B8B2A4] leading-relaxed mb-4">
          We&apos;ll send your full Brand Readiness Report — score, all 12 dimensions, and action plan — straight to you.
        </p>
        {emailSent ? (
          <p className="text-sm text-[#27AE60]">✓ Received. Your report would be sent in production.</p>
        ) : (
          <div className="flex gap-2">
            <TextInput
              type="email"
              value={email}
              onChange={setEmail}
              placeholder="your@email.com"
            />
            <Button variant="gold" onClick={handleEmailSubmit}>Send →</Button>
          </div>
        )}
      </div>

      {/* CTAs */}
      <div className="flex flex-wrap gap-2.5 pt-5 border-t border-white/8 mb-6">
        <Button variant="primary" size="lg" onClick={handleGetAI}>
          {aiLoading ? 'Generating…' : 'Get deeper AI analysis →'}
        </Button>
        <Button variant="ghost" onClick={onReset}>Start over</Button>
      </div>

      <p className="text-[11px] text-center text-[rgba(240,235,224,0.35)] pb-8">
        © 2026 Ngage Media Global · Brand Readiness Index · All responses are confidential
      </p>
    </div>
  )
}
