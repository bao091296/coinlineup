import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import MarketTicker from '@/components/sections/MarketTicker'
import ImageThumb from '@/components/ui/ImageThumb'
import { Article } from '@/lib/data'

interface Props {
  category: string
  title: string
  description: string
  articles: Article[]
}

const tagMap: Record<string, string> = {
  news: 'tag-news', guides: 'tag-guides', markets: 'tag-markets',
  projects: 'tag-projects', sponsored: 'tag-sponsored',
}

const categoryColors: Record<string, string> = {
  news: 'text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-950/40',
  guides: 'text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/40',
  markets: 'text-orange-600 dark:text-orange-400 bg-orange-50 dark:bg-orange-950/40',
  projects: 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-950/40',
  sponsored: 'text-yellow-600 dark:text-yellow-400 bg-yellow-50 dark:bg-yellow-950/40',
}

export default function CategoryListPage({ category, title, description, articles }: Props) {
  const featured = articles.find(a => a.featured) ?? articles[0]
  const rest = articles.filter(a => a.slug !== featured?.slug)
  const tag = tagMap[category] ?? 'tag-news'
  const colorClass = categoryColors[category] ?? categoryColors.news

  return (
    <>
      <Header />
      <div className="h-14" />
      <MarketTicker />

      <main className="bg-surface-secondary min-h-screen">
        {/* Page header */}
        <div className="bg-surface border-b border-surface-border py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-3 mb-2">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${colorClass}`}>{title}</span>
            </div>
            <h1 className="text-2xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              {title}
            </h1>
            <p className="text-sm text-text-secondary max-w-xl">{description}</p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">

          {/* Featured article */}
          {featured && (
            <div className="mb-8">
              <a href={`/${category}/${featured.slug}`}
                className="bg-surface rounded-2xl border border-surface-border overflow-hidden flex flex-col md:flex-row group hover:border-brand/30 hover:shadow-md transition-all duration-200 block">
                <div className="md:w-2/5 flex-shrink-0">
                  <ImageThumb category={category} alt={featured.title} seed={featured.slug}
                    className="h-full md:h-64 rounded-none" />
                </div>
                <div className="flex-1 p-6 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-3">
                    {featured.breaking && <span className="tag-breaking">Breaking</span>}
                    <span className={tag}>{featured.tag}</span>
                    <span className="text-xs text-text-muted">Featured</span>
                  </div>
                  <h2 className="text-xl font-bold text-text-primary group-hover:text-brand leading-snug mb-3 transition-colors"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                    {featured.title}
                  </h2>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4 line-clamp-3">{featured.excerpt}</p>
                  <div className="flex items-center gap-2 text-xs text-text-secondary mt-auto">
                    <div className="w-5 h-5 rounded-full bg-brand/10 flex items-center justify-center text-brand text-xs font-bold">
                      {featured.author[0]}
                    </div>
                    <span className="font-medium text-text-primary">{featured.author}</span>
                    <span>·</span>
                    <span>{featured.date}</span>
                    <span>·</span>
                    <span>{featured.readTime} read</span>
                  </div>
                </div>
              </a>
            </div>
          )}

          {/* Article grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {rest.map((article, i) => (
              <a key={i} href={`/${category}/${article.slug}`}
                className="bg-surface rounded-xl border border-surface-border overflow-hidden group hover:border-brand/30 hover:shadow-md transition-all duration-200 flex flex-col">
                <ImageThumb category={category} alt={article.title} seed={article.slug} />
                <div className="p-4 flex flex-col flex-1">
                  <span className={`${tag} self-start mb-2`}>{article.tag}</span>
                  <h3 className="text-sm font-semibold text-text-primary group-hover:text-brand leading-snug transition-colors flex-1 mb-3"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                    {article.title}
                  </h3>
                  <p className="text-xs text-text-secondary leading-relaxed mb-3 line-clamp-2">{article.excerpt}</p>
                  <div className="flex items-center gap-1.5 text-xs text-text-muted mt-auto">
                    <span>{article.author}</span>
                    <span>·</span>
                    <span>{article.date}</span>
                    <span>·</span>
                    <span>{article.readTime} read</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {articles.length === 0 && (
            <div className="text-center py-20">
              <div className="w-16 h-16 rounded-2xl bg-surface-secondary flex items-center justify-center mx-auto mb-4">
                <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-text-muted">
                  <path d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2" strokeLinecap="round" />
                </svg>
              </div>
              <p className="text-sm font-medium text-text-primary mb-1">No articles yet</p>
              <p className="text-xs text-text-muted">Check back soon for new content.</p>
            </div>
          )}

        </div>
      </main>

      <Footer />
    </>
  )
}
