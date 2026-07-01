'use client'

import { IntakeData } from '@/data/assessment'
import { BackLink, Button, FieldGroup, TextInput, SelectInput, GoldRule, Eyebrow } from '@/components/ui'

interface IntakeProps {
  data: IntakeData
  onChange: (data: IntakeData) => void
  onBack: () => void
  onSubmit: () => void
}

const INDUSTRIES = [
  'Events & Experiential',
  'FMCG & Consumer Goods',
  'Fashion & Lifestyle',
  'Finance & Professional Services',
  'Technology & SaaS',
  'Media & Entertainment',
  'Real Estate & Property',
  'Healthcare & Wellness',
  'NGO / Public Sector',
  'Other',
]

const STAGES = [
  'Just starting out (0–1 years)',
  'Early growth (1–3 years)',
  'Established (3–7 years)',
  'Mature brand (7+ years)',
]

const GOALS = [
  'Attract new clients / customers',
  'Reposition or rebrand',
  'Prepare for a major campaign or launch',
  'Raise investment or credibility',
  'Build internal team alignment',
  'General brand health check',
]

export function Intake({ data, onChange, onBack, onSubmit }: IntakeProps) {
  const set = (key: keyof IntakeData) => (val: string) =>
    onChange({ ...data, [key]: val })

  const handleSubmit = () => {
    if (!data.name.trim() || !data.brand.trim()) {
      alert('Please enter your name and brand name to continue.')
      return
    }
    onSubmit()
  }

  return (
    <div className="max-w-lg mx-auto px-6 py-10">
      <BackLink onClick={onBack} />
      <Eyebrow>Before you begin</Eyebrow>
      <GoldRule />
      <h2 className="text-xl font-medium text-white mb-1.5">A few quick details</h2>
      <p className="text-sm text-[#B8B2A4] leading-relaxed mb-8">
        So we can personalise your results. Takes under a minute.
      </p>

      <div className="grid grid-cols-2 gap-3">
        <FieldGroup label="Your name" required>
          <TextInput value={data.name} onChange={set('name')} placeholder="e.g. Amara Okafor" />
        </FieldGroup>
        <FieldGroup label="Your role">
          <TextInput value={data.role} onChange={set('role')} placeholder="e.g. Founder, CMO" />
        </FieldGroup>
      </div>

      <FieldGroup label="Brand / company name" required>
        <TextInput value={data.brand} onChange={set('brand')} placeholder="e.g. Lagos Style Co." />
      </FieldGroup>

      <div className="grid grid-cols-2 gap-3">
        <FieldGroup label="Industry" required>
          <SelectInput
            value={data.industry}
            onChange={set('industry')}
            options={INDUSTRIES}
            placeholder="Select industry"
          />
        </FieldGroup>
        <FieldGroup label="Brand maturity">
          <SelectInput
            value={data.stage}
            onChange={set('stage')}
            options={STAGES}
            placeholder="Select stage"
          />
        </FieldGroup>
      </div>

      <FieldGroup label="Primary goal right now">
        <SelectInput
          value={data.goal}
          onChange={set('goal')}
          options={GOALS}
          placeholder="Select your main focus"
        />
      </FieldGroup>

      <Button variant="primary" size="lg" fullWidth onClick={handleSubmit}>
        Begin assessment →
      </Button>

      <p className="text-[11px] text-[rgba(240,235,224,0.35)] text-center mt-3">
        Your answers are used only to produce your personalised result.
      </p>
    </div>
  )
}
