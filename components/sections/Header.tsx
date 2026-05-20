'use client'
import { useState } from 'react'
import SearchModal from '@/components/ui/SearchModal'
import NewsletterModal from '@/components/ui/NewsletterModal'
import ThemeToggle from '@/components/ui/ThemeToggle'

const navLinks = [
  { label: 'News', href: '/news' },
  { label: 'Markets', href: '/markets' },
  { label: 'Guides', href: '/guides' },
  { label: 'Projects', href: '/projects' },
  { label: 'About', href: '/about' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [newsletterOpen, setNewsletterOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-surface-border transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">

          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-brand flex items-center justify-center">
              <span className="text-white font-bold text-sm" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>C</span>
            </div>
            <span className="font-bold text-text-primary text-lg" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              CoinLineup
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
            {navLinks.map(l => (
              <a key={l.href} href={l.href}
                className="px-3 py-2 text-sm font-medium text-text-secondary hover:text-brand hover:bg-brand/5 rounded-lg transition-all duration-150">
                {l.label}
              </a>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-1">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 text-text-secondary hover:text-brand hover:bg-brand/5 rounded-lg transition-all"
              aria-label="Search">
              <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="7" cy="7" r="5" /><path d="M11 11l3 3" strokeLinecap="round" />
              </svg>
            </button>
            <ThemeToggle />
            <button
              onClick={() => setNewsletterOpen(true)}
              className="ml-1 px-4 py-1.5 text-sm font-semibold text-white bg-brand hover:bg-brand-dark rounded-lg transition-colors"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Subscribe
            </button>
          </div>

          {/* Mobile */}
          <div className="md:hidden flex items-center gap-1">
            <button onClick={() => setSearchOpen(true)} aria-label="Search" className="p-2 text-text-secondary hover:text-brand rounded-lg">
              <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="8" cy="8" r="6" /><path d="M13 13l4 4" strokeLinecap="round" />
              </svg>
            </button>
            <ThemeToggle />
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu"
              className="p-2 text-text-secondary hover:text-brand rounded-lg">
              <div className="w-5 flex flex-col gap-1.5">
                <span className={`block h-0.5 bg-current transition-all duration-200 ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
                <span className={`block h-0.5 bg-current transition-all duration-200 ${mobileOpen ? 'opacity-0' : ''}`} />
                <span className={`block h-0.5 bg-current transition-all duration-200 ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <div className="md:hidden overflow-hidden transition-all duration-300"
          style={{ maxHeight: mobileOpen ? '340px' : '0', opacity: mobileOpen ? 1 : 0 }}>
          <div className="border-t border-surface-border bg-surface px-4 py-4 flex flex-col gap-1">
            {navLinks.map(l => (
              <a key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-text-secondary hover:text-brand hover:bg-brand/5 rounded-lg transition-all">
                {l.label}
              </a>
            ))}
            <button
              onClick={() => { setMobileOpen(false); setNewsletterOpen(true) }}
              className="mt-2 w-full px-4 py-2.5 text-sm font-semibold text-white bg-brand hover:bg-brand-dark rounded-lg transition-colors">
              Subscribe Free
            </button>
          </div>
        </div>
      </header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
      <NewsletterModal open={newsletterOpen} onClose={() => setNewsletterOpen(false)} />
    </>
  )
}
