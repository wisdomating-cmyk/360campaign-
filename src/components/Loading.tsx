'use client'

import { useEffect, useState } from 'react'

const STEPS = [
  'Scoring your responses',
  'Calculating dimension weights',
  'Mapping your brand gaps',
  'Ranking priority actions',
  'Generating AI verdict',
  'Preparing your full roadmap',
]

interface LoadingProps {
  onComplete: () => void
}

export function Loading({ onComplete }: LoadingProps) {
  const [doneSteps, setDoneSteps] = useState<number[]>([])

  useEffect(() => {
    let cancelled = false
    const run = async () => {
      for (let i = 0; i < STEPS.length; i++) {
        await new Promise((r) => setTimeout(r, 550 + i * 250))
        if (cancelled) return
        setDoneSteps((prev) => [...prev, i])
      }
      await new Promise((r) => setTimeout(r, 350))
      if (!cancelled) onComplete()
    }
    run()
    return () => { cancelled = true }
  }, [onComplete])

  return (
    <div className="max-w-sm mx-auto px-6 pt-24 text-center">
      <div className="loader-ring mx-auto mb-6" />
      <p className="text-sm text-[#B8B2A4] leading-relaxed mb-6">
        Analysing your brand across all 12 dimensions
        <br />
        and generating your personalised action plan…
      </p>
      <ul className="text-left space-y-2 inline-block">
        {STEPS.map((step, i) => {
          const done = doneSteps.includes(i)
          return (
            <li key={step} className="flex items-center gap-2 text-xs transition-colors"
              style={{ color: done ? '#27AE60' : '#B8B2A4' }}>
              <span className="w-4 text-center font-semibold">
                {done ? '✓' : '·'}
              </span>
              {step}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
