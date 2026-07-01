'use client'

import { Question, DIMS } from '@/data/assessment'
import { BackLink, Button } from '@/components/ui'
import clsx from 'clsx'

interface QuizProps {
  questions: Question[]
  answers: Record<number, number>
  currentQ: number
  onSelect: (idx: number) => void
  onNext: () => void
  onBack: () => void
}

export function Quiz({ questions, answers, currentQ, onSelect, onNext, onBack }: QuizProps) {
  const total = questions.length
  const q = questions[currentQ]
  const pct = Math.round((currentQ / total) * 100)
  const dim = DIMS.find((d) => d.id === q.dim)!
  const hasAnswer = answers[currentQ] !== undefined
  const isLast = currentQ === total - 1

  const answeredDims = new Set(
    Object.keys(answers).map((i) => questions[parseInt(i)].dim)
  )

  return (
    <div className="max-w-xl mx-auto px-6 py-10">
      <BackLink onClick={onBack} />

      {/* Progress bar */}
      <div className="h-0.5 bg-[#1C1C22] rounded-full mb-8 overflow-hidden">
        <div
          className="h-full rounded-full progress-fill"
          style={{
            width: `${pct}%`,
            background: 'linear-gradient(90deg, #1A3FD4 0%, #C9A84C 100%)',
          }}
        />
      </div>

      {/* Dimension chips */}
      <div className="flex flex-wrap gap-1.5 mb-6">
        {DIMS.map((d) => {
          const isActive = d.id === q.dim
          const isDone = !isActive && answeredDims.has(d.id)
          return (
            <span
              key={d.id}
              className={clsx(
                'text-[9px] px-2.5 py-1 rounded-full border tracking-[0.04em] whitespace-nowrap transition-all',
                isActive && 'bg-[#1A3FD4] text-white border-[#1A3FD4]',
                isDone && 'text-[#C9A84C] border-[rgba(201,168,76,0.3)] bg-transparent',
                !isActive && !isDone && 'text-[#B8B2A4] border-white/8 bg-[#1C1C22]'
              )}
            >
              {d.shortLabel}
            </span>
          )
        })}
      </div>

      {/* Question header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          <span className="text-[11px] uppercase tracking-[0.12em] text-[#C9A84C] font-medium">
            {dim.label}
          </span>
          <span className="text-[10px] text-[#2F55F0] bg-[rgba(26,63,212,0.12)] px-2 py-0.5 rounded-full">
            {Math.round(dim.weight * 100)}% weight
          </span>
        </div>
        <span className="text-xs text-[#B8B2A4]">
          {currentQ + 1} of {total}
        </span>
      </div>

      {/* Question text */}
      <p className="text-[17px] font-medium text-white leading-snug mb-4">{q.text}</p>

      {/* Context note */}
      {q.context && (
        <div className="border-l-2 border-[#1A3FD4] pl-3 mb-5">
          <p className="text-xs text-[#B8B2A4] leading-relaxed">{q.context}</p>
        </div>
      )}

      {/* Options */}
      <div className="flex flex-col gap-2.5 mb-8">
        {q.options.map((opt, i) => {
          const selected = answers[currentQ] === i
          return (
            <button
              key={i}
              onClick={() => onSelect(i)}
              className={clsx(
                'option-btn w-full text-left flex items-start gap-3 px-4 py-3 rounded-xl border text-sm leading-relaxed',
                selected
                  ? 'selected border-[#2F55F0] bg-[rgba(26,63,212,0.12)] text-white'
                  : 'border-white/8 bg-[#1C1C22] text-[#F0EBE0]'
              )}
            >
              <div
                className={clsx(
                  'w-4 h-4 rounded-full border flex-shrink-0 mt-0.5 flex items-center justify-center transition-all',
                  selected
                    ? 'border-[#2F55F0] bg-[#2F55F0]'
                    : 'border-white/20'
                )}
              >
                {selected && (
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                )}
              </div>
              <span>{opt}</span>
            </button>
          )
        })}
      </div>

      {/* Nav */}
      <div className="flex justify-between items-center">
        {hasAnswer ? (
          <span className="text-xs text-[#B8B2A4] opacity-0">·</span>
        ) : (
          <span className="text-xs text-[#B8B2A4]">Select an answer to continue</span>
        )}
        {hasAnswer && (
          <Button variant="primary" onClick={onNext}>
            {isLast ? 'See results →' : 'Next →'}
          </Button>
        )}
      </div>
    </div>
  )
}
