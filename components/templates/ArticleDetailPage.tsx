import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import MarketTicker from '@/components/sections/MarketTicker'
import ImageThumb from '@/components/ui/ImageThumb'
import { Article } from '@/lib/data'
import { getArticleBody } from '@/lib/content'

interface Props {
  article: Article
  related: Article[]
}

const tagMap: Record<string, string> = {
  news: 'tag-news', guides: 'tag-guides', markets: 'tag-markets',
  projects: 'tag-projects', sponsored: 'tag-sponsored',
}

const shareLinks = (title: string) => [
  { label: 'Twitter (X)', href: `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&via=coinlineup` },
  { label: 'Copy link', href: '#' },
]

export default function ArticleDetailPage({ article, related }: Props) {
  const body = getArticleBody(article)
  const tag = tagMap[article.category] ?? 'tag-news'
  const readMin = parseInt(article.readTime)

  return (
    <>
      <Header />
      <div className="h-14" />
      <MarketTicker />

      <main className="bg-surface-secondary min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8">

            {/* ── Article ── */}
            <article className="bg-surface rounded-2xl border border-surface-border overflow-hidden">
              {/* Hero image */}
              <ImageThumb category={article.category} alt={article.title} seed={article.slug} />

              <div className="p-6 sm:p-8">
                {/* Breadcrumb */}
                <div className="flex items-center gap-2 text-xs text-text-muted mb-4">
                  <a href="/" className="hover:text-brand transition-colors">Home</a>
                  <span>/</span>
                  <a href={`/${article.category}`} className="hover:text-brand transition-colors capitalize">{article.category}</a>
                  <span>/</span>
                  <span className="text-text-secondary truncate max-w-[200px]">{article.title}</span>
                </div>

                {/* Tags */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  {article.breaking && <span className="tag-breaking">Breaking</span>}
                  <span className={tag}>{article.tag}</span>
                </div>

                {/* Title */}
                <h1 className="text-2xl sm:text-3xl font-bold text-text-primary leading-tight mb-4"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  {article.title}
                </h1>

                {/* Meta */}
                <div className="flex flex-wrap items-center gap-3 pb-5 border-b border-surface-border mb-6">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-brand/10 flex items-center justify-center text-brand text-xs font-bold">
                      {article.author[0]}
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-text-primary">{article.author}</p>
                      <p className="text-xs text-text-muted">{article.date}</p>
                    </div>
                  </div>
                  <span className="text-surface-border">|</span>
                  <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                    <svg width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="6" cy="6" r="5" /><path d="M6 3v3l2 1.5" strokeLinecap="round" />
                    </svg>
                    {article.readTime} read · {readMin * 180} words
                  </div>
                </div>

                {/* Body */}
                <div className="prose prose-sm max-w-none">
                  {/* Lead paragraph */}
                  <p className="text-base text-text-primary leading-relaxed font-medium mb-5 text-text-secondary">
                    {body[0]}
                  </p>

                  {body.slice(1).map((para, i) => (
                    <div key={i}>
                      {i === 1 && (
                        /* Pull quote after 2nd paragraph */
                        <blockquote className="my-6 pl-5 border-l-4 border-brand">
                          <p className="text-base italic text-text-secondary leading-relaxed">
                            &ldquo;{para.slice(0, 140).trimEnd()}...&rdquo;
                          </p>
                        </blockquote>
                      )}
                      <p className="text-sm text-text-secondary leading-relaxed mb-5">{para}</p>
                    </div>
                  ))}
                </div>

                {/* Share */}
                <div className="mt-8 pt-6 border-t border-surface-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-text-muted uppercase tracking-wide mb-2">Share this article</p>
                    <div className="flex gap-2">
                      {shareLinks(article.title).map(s => (
                        <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer"
                          className="text-xs font-medium text-text-secondary hover:text-brand border border-surface-border hover:border-brand/40 px-3 py-1.5 rounded-lg transition-all">
                          {s.label}
                        </a>
                      ))}
                    </div>
                  </div>
                  <a href={`/${article.category}`}
                    className="text-xs font-semibold text-brand hover:text-brand-dark flex items-center gap-1.5 transition-colors">
                    ← More {article.category}
                  </a>
                </div>
              </div>
            </article>

            {/* ── Sidebar ── */}
            <aside className="flex flex-col gap-5">

              {/* Author card */}
              <div className="bg-surface rounded-xl border border-surface-border p-5">
                <p className="text-xs font-bold text-text-primary uppercase tracking-wide mb-3"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Author</p>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold">
                    {article.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary">{article.author}</p>
                    <p className="text-xs text-text-muted">CoinLineup Contributor</p>
                  </div>
                </div>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Our editorial team delivers accurate, timely crypto coverage — fact-checked and regularly updated.
                </p>
              </div>

              {/* Related articles */}
              {related.length > 0 && (
                <div className="bg-surface rounded-xl border border-surface-border p-5">
                  <p className="text-xs font-bold text-text-primary uppercase tracking-wide mb-4"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Related Articles</p>
                  <div className="flex flex-col gap-3 divide-y divide-surface-border">
                    {related.map((r, i) => (
                      <a key={i} href={`/${r.category}/${r.slug}`}
                        className={`group flex flex-col gap-1.5 ${i > 0 ? 'pt-3' : ''}`}>
                        <span className={tagMap[r.category] ?? 'tag-news'}>{r.tag}</span>
                        <h4 className="text-xs font-semibold text-text-primary group-hover:text-brand leading-snug transition-colors"
                          style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                          {r.title}
                        </h4>
                        <p className="text-xs text-text-muted">{r.date}</p>
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {/* Newsletter CTA */}
              <div className="bg-brand rounded-xl p-5">
                <p className="text-xs font-bold text-white uppercase tracking-wide mb-1">Newsletter</p>
                <p className="text-sm font-bold text-white mb-1" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  Stay Ahead of the Market
                </p>
                <p className="text-xs text-blue-200 mb-4 leading-relaxed">
                  Daily crypto insights delivered to your inbox.
                </p>
                <a href="/newsletter"
                  className="block text-center text-sm font-semibold text-brand bg-white hover:bg-blue-50 py-2.5 rounded-lg transition-colors">
                  Subscribe Free
                </a>
              </div>

            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  )
}
