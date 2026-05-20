'use client'
import { useState } from 'react'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'

export default function NewsletterPage() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise(r => setTimeout(r, 900))
    setLoading(false)
    setDone(true)
  }

  return (
    <>
      <Header />
      <div className="h-14" />
      <main className="bg-surface-secondary min-h-screen flex items-center justify-center px-4 py-20">
        <div className="w-full max-w-lg">
          {!done ? (
            <div className="bg-surface rounded-2xl border border-surface-border p-8 sm:p-10 text-center">
              <div className="w-14 h-14 rounded-2xl bg-brand/10 flex items-center justify-center mx-auto mb-6">
                <svg width="26" height="26" fill="none" stroke="#0066FF" strokeWidth="2"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h1 className="text-2xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Stay Ahead of the Market</h1>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">Get daily crypto insights before the market moves — news, analysis, and key market updates delivered to your inbox every morning.</p>
              <ul className="flex flex-col gap-2 mb-8 text-left">
                {['Daily market brief before the open', 'Breaking news alerts on major events', 'Curated guides for every skill level', 'No spam — unsubscribe anytime'].map((b, i) => (
                  <li key={i} className="flex items-center gap-2.5 text-sm text-text-secondary"><span className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-950/40 flex items-center justify-center text-green-600 text-xs flex-shrink-0">✓</span>{b}</li>
                ))}
              </ul>
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="your@email.com" className="px-4 py-3 text-sm border border-surface-border rounded-xl focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/10 transition-all text-text-primary placeholder-text-muted bg-surface" />
                <button type="submit" disabled={loading} className="w-full py-3 bg-brand hover:bg-brand-dark text-white font-semibold text-sm rounded-xl transition-colors disabled:opacity-60 flex items-center justify-center gap-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  {loading ? <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" style={{ animation: 'spin 0.7s linear infinite' }} /> : 'Subscribe Free'}
                </button>
              </form>
              <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
            </div>
          ) : (
            <div className="bg-surface rounded-2xl border border-surface-border p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-950/40 flex items-center justify-center mx-auto mb-5">
                <svg width="28" height="28" fill="none" stroke="#16A34A" strokeWidth="2.5"><path d="M5 14l6 6L23 6" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </div>
              <h1 className="text-2xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>You&apos;re subscribed!</h1>
              <p className="text-sm text-text-secondary mb-6">Welcome to the CoinLineup community. Check your inbox for a confirmation email.</p>
              <a href="/" className="inline-block px-6 py-3 bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-xl transition-colors">Back to Homepage</a>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
