'use client'
import { useEffect, useState } from 'react'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (!localStorage.getItem('cl-cookies')) {
      setTimeout(() => setVisible(true), 1400)
    }
  }, [])

  const dismiss = (v: string) => {
    setLeaving(true)
    setTimeout(() => {
      localStorage.setItem('cl-cookies', v)
      setVisible(false)
      setLeaving(false)
    }, 300)
  }

  if (!visible) return null

  return (
    <div
      className="fixed bottom-0 left-0 right-0 z-[90] px-4 pb-4"
      style={{ animation: leaving ? 'slideOutDown 0.3s ease forwards' : 'slideInUp 0.35s ease' }}
      role="region"
      aria-label="Cookie consent"
    >
      <div className="max-w-4xl mx-auto bg-surface border border-surface-border rounded-xl p-5 flex flex-col md:flex-row items-start md:items-center gap-4 shadow-xl">
        <div className="flex items-start gap-3 flex-1">
          <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-brand/10 flex items-center justify-center mt-0.5">
            <svg width="14" height="14" fill="none" stroke="#0066FF" strokeWidth="2" strokeLinecap="round">
              <circle cx="7" cy="7" r="6" />
              <path d="M7 5v3M7 10v.5" />
            </svg>
          </div>
          <p className="text-sm text-text-secondary leading-relaxed">
            We use cookies to improve your experience and analyse site traffic. By continuing, you agree to our{' '}
            <a href="/privacy-policy" className="text-brand hover:underline font-medium">Privacy Policy</a>.
          </p>
        </div>
        <div className="flex gap-3 flex-shrink-0 w-full md:w-auto">
          <button
            onClick={() => dismiss('declined')}
            className="flex-1 md:flex-none text-sm font-medium text-text-secondary hover:text-text-primary border border-surface-border px-4 py-2 rounded-lg transition-colors">
            Essential only
          </button>
          <button
            onClick={() => dismiss('accepted')}
            className="flex-1 md:flex-none text-sm font-semibold text-white bg-brand hover:bg-brand-dark px-4 py-2 rounded-lg transition-colors">
            Accept all
          </button>
        </div>
      </div>

      <style>{`
        @keyframes slideInUp   { from { opacity:0; transform:translateY(100%); } to { opacity:1; transform:translateY(0); } }
        @keyframes slideOutDown { to   { opacity:0; transform:translateY(100%); } }
      `}</style>
    </div>
  )
}
