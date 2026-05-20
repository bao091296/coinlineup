import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import { ARTICLES } from '@/lib/data'

const suggestions = ARTICLES.filter(a => a.featured).slice(0, 3)

export default function NotFound() {
  return (
    <>
      <Header />
      <div className="h-14" />

      <main className="bg-surface-secondary min-h-screen flex flex-col">
        <div className="flex-1 flex items-center justify-center px-4 py-20">
          <div className="max-w-lg w-full text-center">
            {/* 404 illustration */}
            <div className="relative mb-8 flex justify-center">
              <div className="w-32 h-32 rounded-3xl bg-surface border border-surface-border flex items-center justify-center shadow-lg">
                <span className="text-5xl font-bold text-text-primary" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  404
                </span>
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-brand flex items-center justify-center">
                <svg width="14" height="14" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M7 3v4M7 9v.5" />
                </svg>
              </div>
            </div>

            <h1 className="text-2xl font-bold text-text-primary mb-3" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Page not found
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed mb-8 max-w-sm mx-auto">
              The page you&apos;re looking for doesn&apos;t exist or may have been moved. Try searching or browse our latest content below.
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-12">
              <a href="/"
                className="px-6 py-3 bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-xl transition-colors">
                Go to Homepage
              </a>
              <a href="/news"
                className="px-6 py-3 bg-surface border border-surface-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-xl transition-colors">
                Browse News
              </a>
            </div>

            {/* Suggested articles */}
            {suggestions.length > 0 && (
              <div className="text-left bg-surface rounded-2xl border border-surface-border p-5">
                <p className="text-xs font-bold text-text-muted uppercase tracking-wide mb-4">Trending on CoinLineup</p>
                <div className="flex flex-col divide-y divide-surface-border">
                  {suggestions.map((a, i) => (
                    <a key={i} href={`/${a.category}/${a.slug}`}
                      className={`group flex items-start gap-3 ${i > 0 ? 'pt-3 mt-3' : ''}`}>
                      <span className="text-lg font-bold text-surface-border w-5 flex-shrink-0">{i + 1}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-text-primary group-hover:text-brand leading-snug transition-colors">
                          {a.title}
                        </p>
                        <p className="text-xs text-text-muted mt-0.5">{a.date} · {a.readTime} read</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
