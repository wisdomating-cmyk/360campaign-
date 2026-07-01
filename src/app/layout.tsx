import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Brand Readiness Index — Ngage Media Global',
  description: 'A 12-dimension diagnostic that scores your brand across every axis that matters — and delivers an AI-powered action plan tailored to exactly where you are.',
  openGraph: {
    title: 'Brand Readiness Index — Ngage Media Global',
    description: 'Free brand assessment. 12 dimensions. AI-powered results.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
