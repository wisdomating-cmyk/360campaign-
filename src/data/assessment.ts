export interface Dimension {
  id: string
  label: string
  weight: number
  color: string
  shortLabel: string
}

export interface Question {
  dim: string
  text: string
  context?: string
  options: string[]
}

export interface Action {
  weak: string
  strong: string
}

export const DIMS: Dimension[] = [
  { id: 'identity',   label: 'Brand Identity',         shortLabel: 'Identity',    weight: 0.12, color: '#1A3FD4' },
  { id: 'messaging',  label: 'Messaging & Voice',      shortLabel: 'Messaging',   weight: 0.11, color: '#2F55F0' },
  { id: 'visual',     label: 'Visual Consistency',     shortLabel: 'Visual',      weight: 0.10, color: '#C9A84C' },
  { id: 'digital',    label: 'Digital Presence',       shortLabel: 'Digital',     weight: 0.10, color: '#4A90E2' },
  { id: 'audience',   label: 'Audience Clarity',       shortLabel: 'Audience',    weight: 0.09, color: '#8B5CF6' },
  { id: 'reputation', label: 'Reputation & Trust',     shortLabel: 'Reputation',  weight: 0.08, color: '#27AE60' },
  { id: 'content',    label: 'Content & Storytelling', shortLabel: 'Content',     weight: 0.09, color: '#E67E22' },
  { id: 'campaign',   label: 'Campaign Readiness',     shortLabel: 'Campaign',    weight: 0.08, color: '#E74C3C' },
  { id: 'experience', label: 'Brand Experience',       shortLabel: 'Experience',  weight: 0.08, color: '#1ABC9C' },
  { id: 'alignment',  label: 'Internal Alignment',     shortLabel: 'Alignment',   weight: 0.07, color: '#F39C12' },
  { id: 'competitor', label: 'Competitor Awareness',   shortLabel: 'Competitor',  weight: 0.05, color: '#9B59B6' },
  { id: 'budget',     label: 'Budget & Investment',    shortLabel: 'Budget',      weight: 0.03, color: '#BDC3C7' },
]

export const ALL_QUESTIONS: Question[] = [
  // IDENTITY
  {
    dim: 'identity',
    text: "How clearly defined is your brand's core purpose — why it exists beyond making money?",
    context: "A brand without a clear 'why' struggles to attract loyalty and justify premium pricing.",
    options: ['Never formally defined', 'Vague sense of it internally', 'Written down and shared internally', 'Drives every major decision we make'],
  },
  {
    dim: 'identity',
    text: "Could any member of your team articulate your brand's competitive difference in one sentence?",
    options: ["Unlikely — differs person to person", "Some could, others couldn't", 'Most could with similar phrasing', 'Yes — consistent and well-understood across the team'],
  },
  // MESSAGING
  {
    dim: 'messaging',
    text: 'How consistent is your tone of voice across social media, emails, pitches, and proposals?',
    context: 'Inconsistent tone signals an immature brand and confuses potential clients.',
    options: ["Very inconsistent — depends who writes", 'Consistent in some channels, not others', 'Mostly consistent with some drift', 'Highly consistent — recognisable anywhere'],
  },
  {
    dim: 'messaging',
    text: 'How well does your brand communicate outcomes (what clients gain) rather than features (what you offer)?',
    options: ['We mostly describe what we do', 'Mix of features and some outcomes', 'Mostly outcomes-led with some feature detail', 'Entirely outcomes-led — clients immediately see the value'],
  },
  // VISUAL
  {
    dim: 'visual',
    text: 'How consistent are your brand visuals — logo, colours, fonts — across all touchpoints?',
    context: 'Visual inconsistency is often the first thing prospects notice negatively.',
    options: ['No defined brand guidelines', "Guidelines exist but aren't followed", 'Usually consistent with some exceptions', 'Rigidly consistent across every touchpoint'],
  },
  {
    dim: 'visual',
    text: 'How professional and current does your brand look compared to your top competitors?',
    options: ['Noticeably weaker or dated', 'Roughly comparable', 'Professional and on par', 'Visually stronger than most competitors'],
  },
  // DIGITAL
  {
    dim: 'digital',
    text: 'How up-to-date and client-ready is your website right now?',
    context: 'For premium brands, a dated website is more damaging than no website.',
    options: ['Outdated or non-existent', 'Live but not impressive', 'Professional and mostly current', "A strong, active showpiece we're proud of"],
  },
  {
    dim: 'digital',
    text: 'How effectively does your digital presence convert interest into enquiries or leads?',
    options: ["It doesn't — no clear calls to action", 'Occasionally, mostly by chance', 'Reasonably well with some conversion paths', 'Very effectively — optimised to convert interest into action'],
  },
  // AUDIENCE
  {
    dim: 'audience',
    text: 'How precisely can you describe the specific person your brand is trying to reach?',
    context: 'Trying to speak to everyone is one of the most common brand failure modes.',
    options: ["Broadly — anyone who needs our service", "A general demographic like 'professionals'", 'A named type with specific characteristics', 'A detailed persona with pain points, language, and habits'],
  },
  {
    dim: 'audience',
    text: 'How well do you understand why clients choose you over alternatives?',
    options: ["We haven't researched this", "We have assumptions but haven't tested them", 'Good sense from informal client feedback', 'We know precisely — from structured conversations and data'],
  },
  // REPUTATION
  {
    dim: 'reputation',
    text: 'What does your body of past work say about your brand to a cold prospect?',
    context: 'Your portfolio and case studies are often your strongest brand asset — or a missed opportunity.',
    options: ["We don't have much on record", 'Some examples, not well presented', 'A solid portfolio, professionally presented', 'Compelling case studies that clearly demonstrate value'],
  },
  {
    dim: 'reputation',
    text: 'How actively do you gather and display client testimonials, case studies, or press coverage?',
    options: ["We don't collect or display these", 'Ad hoc — whatever comes in naturally', 'We collect testimonials but no formal process', 'Active, systematic process — displayed prominently everywhere'],
  },
  // CONTENT
  {
    dim: 'content',
    text: 'Does your brand consistently produce content that educates, inspires, or entertains your target audience?',
    context: 'Brands that tell stories regularly stay top of mind even when prospects are not ready to buy.',
    options: ['We produce very little content', 'Occasional content with no clear strategy', 'Regular content on some platforms', 'Consistent, intentional content that builds brand affinity'],
  },
  {
    dim: 'content',
    text: "How compelling is your brand's origin story or founding narrative when you share it?",
    options: ["We don't really have or share one", "We have a rough version but it's not polished", 'A decent story that resonates with some audiences', 'A clear, emotionally resonant narrative that people remember and repeat'],
  },
  // CAMPAIGN
  {
    dim: 'campaign',
    text: 'If you launched a major marketing campaign tomorrow, how prepared is your brand infrastructure to support it?',
    context: 'Campaigns amplify what is already there — good campaigns amplify strengths; premature ones expose gaps.',
    options: ['Not prepared — no clear brand foundation yet', 'Partially — some elements in place', 'Mostly ready with a few gaps to address', 'Fully prepared — consistent brand assets across every channel'],
  },
  {
    dim: 'campaign',
    text: 'How clearly defined are your campaign goals, target metrics, and success criteria when you run activations?',
    options: ["We don't usually set these upfront", 'Rough ideas but not formally defined', 'Defined but not always tracked rigorously', 'Always clearly defined, tracked, and reviewed post-campaign'],
  },
  // EXPERIENCE
  {
    dim: 'experience',
    text: 'How intentional and consistent is your brand experience at physical events, meetings, or touchpoints?',
    context: 'For event-led brands, the in-person experience is the brand — inconsistency there is especially costly.',
    options: ["We haven't thought about this systematically", 'Some elements are branded, others not', 'Mostly intentional with some inconsistencies', 'Every physical touchpoint is carefully branded and consistent'],
  },
  {
    dim: 'experience',
    text: 'How well does the sensory experience of your brand — space, materials, hospitality — reflect your positioning?',
    options: ["There's a clear mismatch", 'Partially aligned with room for improvement', 'Mostly aligned with minor gaps', 'Deeply aligned — the experience reinforces the brand at every level'],
  },
  // ALIGNMENT
  {
    dim: 'alignment',
    text: 'How well does your internal team understand and embody the brand values in their daily work?',
    context: 'Internal brand alignment is the invisible infrastructure of external brand consistency.',
    options: ['Very few people think about this day-to-day', "Awareness exists but it's not embedded in how we operate", 'Mostly understood with some variance across teams', 'Deeply embedded — team members are active brand ambassadors'],
  },
  {
    dim: 'alignment',
    text: 'How aligned is leadership on the brand direction, positioning, and priorities?',
    options: ['Leadership have quite different views', 'Broadly aligned with some friction points', 'Mostly aligned with occasional disagreements', 'Fully aligned — leadership consistently model and reinforce the brand'],
  },
  // COMPETITOR
  {
    dim: 'competitor',
    text: 'How well do you understand how your key competitors are positioning themselves in the market?',
    context: "You can't differentiate from competitors you haven't studied.",
    options: ['We rarely look at what competitors are doing', 'We have rough awareness but nothing systematic', 'We track competitors reasonably well', 'Deep, ongoing competitive intelligence that informs our decisions'],
  },
  {
    dim: 'competitor',
    text: 'How clearly differentiated is your brand from your two or three closest competitors?',
    options: ["We're quite similar in how we present ourselves", 'Some differentiation but nothing sharp', 'Meaningfully differentiated in most respects', "Clearly and compellingly distinct — clients can articulate why we're different"],
  },
  // BUDGET
  {
    dim: 'budget',
    text: 'Is there a dedicated budget for brand and marketing investment this year?',
    context: 'Sustainable brand building requires planned, consistent investment — not ad hoc spending when revenue allows.',
    options: ['No dedicated budget — we spend when we have spare cash', 'A vague allocation but not formally planned', 'A defined budget, though sometimes underutilised', 'A structured budget with clear allocation across channels and initiatives'],
  },
  {
    dim: 'budget',
    text: 'How strategically is your current marketing spend allocated across brand-building vs short-term lead generation?',
    options: ['Almost entirely short-term or reactive', 'Mostly short-term with some brand spend', 'Reasonable balance with room to shift', 'Strategically balanced and regularly reviewed against brand goals'],
  },
]

export const ACTIONS: Record<string, Action> = {
  identity: {
    weak: "Define your brand's core purpose, positioning, and competitive difference in a one-page brand brief — this is the foundation everything else rests on.",
    strong: 'Ensure every team member can articulate what makes you different in one sentence — document it and make it inescapable.',
  },
  messaging: {
    weak: 'Develop a single, tested brand story every team member can deliver confidently — and write a short messaging guide so the language stays consistent.',
    strong: 'Build a tone-of-voice guide with 3–5 principles and real examples of on- and off-brand copy.',
  },
  visual: {
    weak: "Create a proper brand style guide covering logo rules, colour codes, typography, and do's and don'ts — and enforce it across every output.",
    strong: 'Audit your last 20 branded touchpoints for consistency and fix any deviations from your guidelines.',
  },
  digital: {
    weak: 'Update your website and key social profiles to reflect your current work and positioning — a dated digital presence undercuts every other brand investment.',
    strong: "Optimise your site's conversion paths — ensure every page has a clear next step and tracks enquiry sources.",
  },
  audience: {
    weak: 'Conduct 5–10 conversations with ideal clients to understand their exact language, priorities, and objections — then rewrite your core messaging around what you learn.',
    strong: 'Develop a detailed audience persona informed by at least 5 conversations with your best clients this quarter.',
  },
  reputation: {
    weak: 'Start documenting your best work immediately — even short project summaries with outcomes are more powerful than nothing. Referrals and testimonials are your fastest wins.',
    strong: 'Commission 2–3 detailed case studies from your best projects and make them the centrepiece of your sales process.',
  },
  content: {
    weak: 'Commit to a minimum content schedule — even one piece per week — and build a simple editorial calendar that reflects your brand positioning.',
    strong: "Develop your brand's core story arc and train your team to use it consistently across content formats.",
  },
  campaign: {
    weak: 'Before your next campaign, complete a brand audit to ensure your assets, messaging, and digital presence can carry the traffic a campaign will send their way.',
    strong: 'Define clear campaign goals, target metrics, and post-campaign review templates before any activation launches.',
  },
  experience: {
    weak: 'Map every physical brand touchpoint — from proposals to event materials to hospitality — and identify which ones do not yet reflect your brand positioning.',
    strong: 'Create a brand experience checklist for events and client interactions to ensure consistency regardless of who delivers it.',
  },
  alignment: {
    weak: 'Run an internal brand workshop to align leadership and team on your positioning, values, and what the brand stands for in practice — not just on paper.',
    strong: 'Introduce a quarterly brand review meeting where leadership actively monitors and reinforces alignment across teams.',
  },
  competitor: {
    weak: 'Conduct a structured competitor audit: map how your top 3 competitors position themselves, what they claim, and what gaps they leave — then sharpen your own differentiation.',
    strong: 'Set up a simple competitor monitoring system to track their messaging, campaigns, and positioning shifts on an ongoing basis.',
  },
  budget: {
    weak: 'Define a minimum annual brand budget — even a modest allocation — and protect it from being raided for short-term operational costs.',
    strong: 'Review your current spend balance between brand-building and short-term lead generation, and shift toward a more strategic long-term ratio.',
  },
}

export type AssessmentType = 'quick' | 'full'

export interface IntakeData {
  name: string
  role: string
  brand: string
  industry: string
  stage: string
  goal: string
}

export interface DimScore {
  avg: number
  count: number
  total: number
}

export function buildQuestions(type: AssessmentType): Question[] {
  const perDim = type === 'quick' ? 1 : 2
  const qs: Question[] = []
  DIMS.forEach((d) => {
    const pool = ALL_QUESTIONS.filter((q) => q.dim === d.id)
    qs.push(...pool.slice(0, perDim))
  })
  return qs
}

export function calcScores(
  questions: Question[],
  answers: Record<number, number>
): { dimScores: Record<string, DimScore>; overall: number } {
  const dimScores: Record<string, DimScore> = {}
  DIMS.forEach((d) => (dimScores[d.id] = { total: 0, count: 0, avg: 0 }))

  questions.forEach((q, i) => {
    const a = answers[i]
    if (a !== undefined) {
      const score = (a / (q.options.length - 1)) * 100
      dimScores[q.dim].total += score
      dimScores[q.dim].count++
    }
  })

  let overall = 0
  DIMS.forEach((d) => {
    const ds = dimScores[d.id]
    ds.avg = ds.count ? Math.round(ds.total / ds.count) : 0
    overall += ds.avg * d.weight
  })

  return { dimScores, overall: Math.round(overall) }
}

export function getTier(score: number) {
  if (score >= 80) return { label: 'Strong',          color: '#27AE60', bg: 'rgba(39,174,96,0.15)' }
  if (score >= 60) return { label: 'Developing',      color: '#C9A84C', bg: 'rgba(201,168,76,0.15)' }
  if (score >= 40) return { label: 'Early stage',     color: '#E67E22', bg: 'rgba(230,126,34,0.15)' }
  return              { label: 'Needs attention', color: '#C0392B', bg: 'rgba(192,57,43,0.15)' }
}

export function getVerdict(score: number) {
  if (score >= 80)
    return {
      head: "Your brand is in strong shape — now it's about precision",
      body: 'You have the foundations that allow premium positioning and confident client conversations. The focus now is refinement, consistency at scale, and ensuring your strongest assets are front and centre in every touchpoint. With 12 dimensions in play, even a strong brand will have pockets of underinvestment — the breakdown below will show you exactly where.',
    }
  if (score >= 60)
    return {
      head: 'Your brand has real potential — with specific gaps to close',
      body: 'The core is there, but inconsistencies across some of the 12 dimensions are likely costing you credibility and making it harder to command premium fees. The good news: targeted work on your 2–3 weakest areas will compound quickly. You are closer than you might think.',
    }
  if (score >= 40)
    return {
      head: 'Your brand needs structured investment before the next step',
      body: 'You are operating without the brand infrastructure that protects and amplifies your work. Across 12 dimensions, gaps in even 2–3 foundational areas can undermine everything else. The priority is foundation-building — not campaigns or activations.',
    }
  return {
    head: 'Brand foundations need urgent attention',
    body: 'Without clear identity, consistent messaging, and a professional presence, you are leaving revenue on the table. Start with identity and messaging — those two dimensions underpin all twelve. Everything else becomes exponentially easier once those are solid.',
  }
}

export function getPriorityActions(
  dimScores: Record<string, DimScore>
): Array<{ num: number; dim: string; text: string }> {
  return DIMS.map((d) => ({ ...d, score: dimScores[d.id].avg }))
    .sort((a, b) => a.score - b.score)
    .slice(0, 3)
    .map((d, i) => ({
      num: i + 1,
      dim: d.label,
      text: d.score < 60 ? ACTIONS[d.id].weak : ACTIONS[d.id].strong,
    }))
}
