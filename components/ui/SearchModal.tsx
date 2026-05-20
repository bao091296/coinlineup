'use client'
import { useEffect, useRef, useState } from 'react'
import { ARTICLES } from '@/lib/data'

interface SearchModalProps { open: boolean; onClose: () => void }

const trending = ['Bitcoin ETF', 'Ethereum staking', 'DeFi protocols', 'XRP price', 'Solana L2']

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)

  const results = query.length > 1
    ? ARTICLES.filter(a =>
        a.title.toLowerCase().includes(query.toLowerCase()) ||
        a.category.includes(query.toLowerCase()) ||
        a.tag.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 80)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      setQuery('')
    }
    return () => { document.body.style.overflow = '' }
  }, [open])

  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  if (!open) return null

  const tagClass: Record<string, string> = {
    news: 'tag-news', guides: 'tag-guides', markets: 'tag-markets',
    projects: 'tag-projects', sponsored: 'tag-sponsored',
  }

  return (
    <>
      <div
        className="fixed inset-0 z-[100] bg-black/50 backdrop-blur-sm"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.15s ease' }}
        aria-hidden="true"
      />
      <div
        className="fixed top-[8vh] left-1/2 z-[101] w-full max-w-xl -translate-x-1/2 px-4"
        style={{ animation: 'slideDown 0.2s cubic-bezier(0.22,1,0.36,1)' }}
        role="dialog" aria-modal="true" aria-label="Search"
      >
        <div className="bg-surface rounded-2xl shadow-2xl overflow-hidden border border-surface-border">

          {/* Input row */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-surface-border">
            <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted flex-shrink-0">
              <circle cx="7" cy="7" r="5" /><path d="M11 11l3 3" strokeLinecap="round" />
            </svg>
            <input
              ref={inputRef}
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search news, guides, markets..."
              className="flex-1 text-sm text-text-primary placeholder-text-muted bg-transparent focus:outline-none"
            />
            <button
              onClick={onClose}
              className="text-xs font-medium text-text-muted border border-surface-border px-2 py-1 rounded-lg hover:bg-surface-secondary transition-colors">
              ESC
            </button>
          </div>

          {/* Search results */}
          {query.length > 1 && (
            <div>
              {results.length === 0 ? (
                <div className="px-5 py-10 text-center">
                  <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center mx-auto mb-3">
                    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-text-muted">
                      <circle cx="8" cy="8" r="6" /><path d="M13 13l3 3" strokeLinecap="round" />
                    </svg>
                  </div>
                  <p className="text-sm font-medium text-text-primary mb-1">No results found</p>
                  <p className="text-xs text-text-muted">Try &ldquo;{query}&rdquo; with different keywords</p>
                </div>
              ) : (
                <>
                  <div className="px-5 pt-3 pb-1">
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-wide">{results.length} result{results.length !== 1 ? 's' : ''}</p>
                  </div>
                  <ul>
                    {results.map((a, i) => (
                      <li key={i}>
                        <a href={`/${a.category}/${a.slug}`} onClick={onClose}
                          className="flex items-start gap-3 px-5 py-3 hover:bg-surface-secondary border-b border-surface-border last:border-0 group transition-colors">
                          <span className={`${tagClass[a.category]} flex-shrink-0 mt-0.5`}>{a.tag}</span>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-text-primary group-hover:text-brand leading-snug transition-colors">{a.title}</p>
                            <p className="text-xs text-text-muted mt-0.5">{a.author} · {a.date} · {a.readTime} read</p>
                          </div>
                          <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted group-hover:text-brand flex-shrink-0 mt-0.5 transition-colors">
                            <path d="M3 7h8M7 4l4 3-4 3" strokeLinecap="round" strokeLinejoin="round" />
                          </svg>
                        </a>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          )}

          {/* Default state */}
          {query.length <= 1 && (
            <div className="px-5 py-4 space-y-4">
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2.5">Trending</p>
                <div className="flex flex-wrap gap-2">
                  {trending.map(s => (
                    <button key={s} onClick={() => setQuery(s)}
                      className="text-xs font-medium text-text-secondary hover:text-brand border border-surface-border hover:border-brand/40 px-3 py-1.5 rounded-lg transition-all flex items-center gap-1.5">
                      <svg width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2" className="text-text-muted">
                        <path d="M5 1l1.5 3 3.5.5-2.5 2.5.5 3.5L5 9l-3 1.5.5-3.5L0 4.5l3.5-.5z" />
                      </svg>
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2.5">Browse</p>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: 'News', href: '/news', cls: 'tag-news' },
                    { label: 'Markets', href: '/markets', cls: 'tag-markets' },
                    { label: 'Guides', href: '/guides', cls: 'tag-guides' },
                    { label: 'Projects', href: '/projects', cls: 'tag-projects' },
                  ].map(s => (
                    <a key={s.label} href={s.href} onClick={onClose} className={`${s.cls} cursor-pointer hover:opacity-80 transition-opacity`}>
                      {s.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Footer hint */}
          <div className="px-5 py-2.5 border-t border-surface-border bg-surface-secondary flex items-center gap-3 text-xs text-text-muted">
            <span><kbd className="font-mono bg-surface border border-surface-border rounded px-1">↑↓</kbd> navigate</span>
            <span><kbd className="font-mono bg-surface border border-surface-border rounded px-1">↵</kbd> select</span>
            <span><kbd className="font-mono bg-surface border border-surface-border rounded px-1">esc</kbd> close</span>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes slideDown { from { opacity:0; transform:translate(-50%,-10px); } to { opacity:1; transform:translate(-50%,0); } }
        @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
      `}</style>
    </>
  )
}
