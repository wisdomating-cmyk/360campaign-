import { ReactNode } from 'react'
import clsx from 'clsx'

// ── Button ──────────────────────────────────────────────────

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'gold' | 'ghost'
  size?: 'md' | 'lg'
  fullWidth?: boolean
  disabled?: boolean
  type?: 'button' | 'submit'
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  type = 'button',
}: ButtonProps) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={clsx(
        'inline-flex items-center gap-2 font-medium rounded-lg cursor-pointer transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed',
        size === 'md' && 'px-6 py-3 text-sm',
        size === 'lg' && 'px-8 py-3.5 text-base rounded-xl',
        fullWidth && 'w-full justify-center',
        variant === 'primary' && 'bg-[#1A3FD4] text-white hover:bg-[#2F55F0]',
        variant === 'gold' && 'bg-[#C9A84C] text-[#0A0A0C] hover:bg-[#E2C46A]',
        variant === 'ghost' &&
          'bg-transparent text-[#B8B2A4] border border-white/10 hover:border-white/20 hover:text-[#F0EBE0]'
      )}
    >
      {children}
    </button>
  )
}

// ── GoldRule ────────────────────────────────────────────────

export function GoldRule() {
  return <div className="w-10 h-px bg-[#C9A84C] mb-5" />
}

// ── Eyebrow ─────────────────────────────────────────────────

export function Eyebrow({ children, color = 'gold' }: { children: ReactNode; color?: 'gold' | 'cobalt' }) {
  return (
    <p
      className={clsx(
        'text-[11px] uppercase tracking-[0.14em] font-medium mb-1.5',
        color === 'gold' ? 'text-[#C9A84C]' : 'text-[#2F55F0]'
      )}
    >
      {children}
    </p>
  )
}

// ── SectionLabel ────────────────────────────────────────────

export function SectionLabel({ children, color = 'gold' }: { children: ReactNode; color?: 'gold' | 'cobalt' }) {
  return (
    <p
      className={clsx(
        'text-[11px] uppercase tracking-[0.12em] font-medium mb-3',
        color === 'gold' ? 'text-[#C9A84C]' : 'text-[#2F55F0]'
      )}
    >
      {children}
    </p>
  )
}

// ── AiBadge ─────────────────────────────────────────────────

export function AiBadge({ label = 'AI analysis' }: { label?: string }) {
  return (
    <div className="inline-flex items-center gap-1.5 text-[10px] text-[#2F55F0] bg-[rgba(26,63,212,0.12)] rounded-full px-2.5 py-1 uppercase tracking-[0.06em] mb-2">
      <span className="w-1.5 h-1.5 rounded-full bg-[#2F55F0] animate-pulse-dot" />
      {label}
    </div>
  )
}

// ── Card ────────────────────────────────────────────────────

export function Card({
  children,
  className,
  border = 'default',
}: {
  children: ReactNode
  className?: string
  border?: 'default' | 'gold' | 'cobalt'
}) {
  return (
    <div
      className={clsx(
        'rounded-xl p-5',
        border === 'default' && 'bg-[#24242C] border border-white/8',
        border === 'gold' && 'bg-[#24242C] border border-[rgba(201,168,76,0.25)]',
        border === 'cobalt' && 'bg-[#1C1C22] border border-[rgba(47,85,240,0.35)]',
        className
      )}
    >
      {children}
    </div>
  )
}

// ── BackLink ────────────────────────────────────────────────

export function BackLink({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="inline-flex items-center gap-1.5 text-xs text-[#B8B2A4] hover:text-[#F0EBE0] transition-colors mb-8"
    >
      ← Back
    </button>
  )
}

// ── FieldGroup ──────────────────────────────────────────────

export function FieldGroup({
  label,
  required,
  children,
}: {
  label: string
  required?: boolean
  children: ReactNode
}) {
  return (
    <div className="mb-5">
      <label className="block text-xs text-[#B8B2A4] tracking-[0.04em] mb-1.5">
        {label}
        {required && <span className="text-[#2F55F0] ml-0.5">*</span>}
      </label>
      {children}
    </div>
  )
}

// ── TextInput ───────────────────────────────────────────────

interface InputProps {
  id?: string
  value: string
  onChange: (v: string) => void
  placeholder?: string
  type?: string
}

export function TextInput({ id, value, onChange, placeholder, type = 'text' }: InputProps) {
  return (
    <input
      id={id}
      type={type}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      placeholder={placeholder}
      className="w-full bg-[#1C1C22] border border-white/8 rounded-lg px-3.5 py-2.5 text-sm text-[#F0EBE0] placeholder-[#B8B2A4]/50 outline-none focus:border-[#2F55F0] transition-colors"
    />
  )
}

// ── SelectInput ─────────────────────────────────────────────

export function SelectInput({
  value,
  onChange,
  options,
  placeholder,
}: {
  value: string
  onChange: (v: string) => void
  options: string[]
  placeholder?: string
}) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full bg-[#1C1C22] border border-white/8 rounded-lg px-3.5 py-2.5 text-sm text-[#F0EBE0] outline-none focus:border-[#2F55F0] transition-colors appearance-none"
      style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='%23B8B2A4' d='M6 8L1 3h10z'/%3E%3C/svg%3E\")", backgroundRepeat: 'no-repeat', backgroundPosition: 'right 14px center' }}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map((o) => (
        <option key={o} value={o} style={{ background: '#131317' }}>
          {o}
        </option>
      ))}
    </select>
  )
}
