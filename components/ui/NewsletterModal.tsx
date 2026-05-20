'use client'
import { useEffect, useState } from 'react'

interface NewsletterModalProps { open: boolean; onClose: () => void }

const benefits = [
  'Daily market briefs before the market opens',
  'Breaking news alerts on major events',
  'Curated guides for every skill level',
]

export default function NewsletterModal({ open, onClose }: NewsletterModalProps) {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else { document.body.style.overflow = ''; setDone(false); setEmail('') }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    setDone(true)
  }

  if (!open) return null

  return (
    <>
      <div
        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
        style={{ animation: 'fadeIn 0.15s ease' }}
      />
      <div className="fixed inset-0 z-[101] flex items-center justify-center px-4 pointer-events-none">
        <div
          className="w-full max-w-md bg-surface rounded-2xl shadow-2xl overflow-hidden pointer-events-auto border border-surface-border"
          style={{ animation: 'scaleUp 0.22s cubic-bezier(0.22,1,0.36,1)' }}
          role="dialog" aria-modal="true"
        >
          {/* Top accent */}
          <div className="h-1 bg-gradient-to-r from-brand to-blue-400 w-full" />

          <div className="p-7 relative">
            {/* Close */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-text-muted hover:text-text-primary p-1.5 rounded-lg hover:bg-surface-secondary transition-colors"
              aria-label="Close">
              <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M2 2l10 10M12 2L2 12" strokeLinecap="round" />
              </svg>
            </button>

            {!done ? (
              <>
                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl bg-brand/10 flex items-center justify-center mb-4">
                  <svg width="22" height="22" fill="none" stroke="#0066FF" strokeWidth="2">
                    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>

                <h2 className="text-xl font-bold text-text-primary mb-1" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  Stay Ahead of the Market
                </h2>
                <p className="text-sm text-text-secondary mb-4 leading-relaxed">
                  Get daily crypto insights before the market moves — delivered straight to your inbox.
                </p>

                {/* Benefits */}
                <ul className="flex flex-col gap-2 mb-5">
                  {benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-2 text-xs text-text-secondary">
                      <span className="text-green-500 font-bold mt-0.5 flex-shrink-0">✓</span>
                      {b}
                    </li>
                  ))}
                </ul>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                  <input
                    type="email" required value={email} onChange={e => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    className="px-4 py-3 text-sm border border-surface-border rounded-xl focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all text-text-primary placeholder-text-muted bg-surface"
                  />
                  <button
                    type="submit" disabled={loading}
                    className="w-full py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                    {loading
                      ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" style={{ animation: 'spin 0.7s linear infinite' }} />
                      : 'Subscribe Free'}
                  </button>
                </form>

                <p className="text-xs text-text-muted text-center mt-3">
                  Free to join · No spam · Unsubscribe anytime
                </p>
              </>
            ) : (
              <div className="text-center py-4" style={{ animation: 'scaleUp 0.3s ease' }}>
                <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/50 flex items-center justify-center mx-auto mb-4">
                  <svg width="28" height="28" fill="none" stroke="#16A34A" strokeWidth="2.5">
                    <path d="M5 14l6 6L23 6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h2 className="text-xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  You&apos;re subscribed!
                </h2>
                <p className="text-sm text-text-secondary mb-6">
                  Welcome aboard. Check your inbox for a confirmation email.
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 border border-surface-border text-text-secondary hover:text-text-primary hover:border-brand/40 text-sm font-medium rounded-xl transition-colors">
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes scaleUp { from { opacity:0; transform:scale(0.95); } to { opacity:1; transform:scale(1); } }
        @keyframes fadeIn  { from { opacity:0; } to { opacity:1; } }
        @keyframes spin    { to { transform:rotate(360deg); } }
      `}</style>
    </>
  )
}
