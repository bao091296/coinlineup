'use client'
import { useState } from 'react'
import { useToast } from '@/components/ui/Toast'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const { show } = useToast()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 800))
    setLoading(false)
    setEmail('')
    show('You\'re subscribed! Check your inbox soon.', 'success')
  }

  return (
    <section className="bg-brand py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <div className="reveal">
          <p className="text-blue-200 text-sm font-semibold uppercase tracking-wide mb-2">Newsletter</p>
          <h2 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
            Stay Ahead of the Market
          </h2>
          <p className="text-blue-100 text-sm leading-relaxed mb-6 max-w-lg mx-auto">
            Get daily crypto insights before the market moves — news, analysis, and key market moves delivered to your inbox.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto mb-4">
            <input
              type="email"
              required
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 px-4 py-3 rounded-xl bg-white/15 border border-white/25 text-white placeholder-blue-200 text-sm focus:outline-none focus:border-white/60 transition-colors"
            />
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-white text-brand font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors disabled:opacity-70 flex items-center justify-center gap-2"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              {loading ? (
                <span className="w-4 h-4 border-2 border-brand/30 border-t-brand rounded-full" style={{ animation: 'spin 0.7s linear infinite' }} />
              ) : 'Subscribe'}
            </button>
          </form>

          <div className="flex items-center justify-center gap-4 text-blue-200 text-xs">
            <span className="flex items-center gap-1"><span className="text-green-300">✓</span> Free to join</span>
            <span className="flex items-center gap-1"><span className="text-green-300">✓</span> No spam</span>
            <span className="flex items-center gap-1"><span className="text-green-300">✓</span> Unsubscribe anytime</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function CommunityTrustSection() {
  return (
    <section className="bg-surface border-b border-surface-border py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h2 className="text-xl font-bold text-text-primary mb-1" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Join 50,000+ crypto enthusiasts
            </h2>
            <p className="text-sm text-text-secondary">Your go-to source for crypto news, guides, and market insights.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map(i => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
            </div>
            <p className="text-sm font-semibold text-text-primary">4.8/5</p>
            <p className="text-sm text-text-muted">from 2,300+ reviews</p>
          </div>
          <div className="flex gap-3 flex-wrap justify-center md:justify-end">
            {[
              { label: 'Twitter (X)', href: 'https://x.com/coinlineup' },
              { label: 'Discord', href: '#' },
              { label: 'YouTube', href: 'https://www.youtube.com/@coinlineup' },
              { label: 'Instagram', href: 'https://www.instagram.com/coinlineup/' },
            ].map(s => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                className="text-xs font-medium text-text-secondary hover:text-brand border border-surface-border hover:border-brand/40 px-3 py-1.5 rounded-lg transition-all">
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
