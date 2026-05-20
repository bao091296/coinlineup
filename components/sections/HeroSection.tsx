import ImageThumb from '@/components/ui/ImageThumb'
import { ARTICLES } from '@/lib/data'

const latestNews = ARTICLES.filter(a => a.category === 'news').slice(0, 5)
const hero = ARTICLES.find(a => a.breaking)!
const mostRead = [
  'Why Ethereum Could Outperform Bitcoin in Q2 2025',
  "Solana Breaks Key Resistance — What's Next?",
  'Top 10 AI Crypto Coins to Watch in 2025',
  "How to Stake Ethereum: A Beginner's Guide",
  'What is DeFi? The Ultimate Beginner Guide',
]

export default function HeroSection() {
  return (
    <section className="bg-surface border-b border-surface-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr_220px] gap-6">

          {/* LEFT — Latest News */}
          <aside className="border-r border-surface-border pr-6">
            <div className="section-header">
              <h2 className="section-title">Latest News</h2>
              <a href="/news" className="view-all">View All</a>
            </div>
            <ul className="flex flex-col divide-y divide-surface-border">
              {latestNews.map((item, i) => (
                <li key={i} className={`reveal stagger-${i + 1} py-3 group`}>
                  <a href={`/news/${item.slug}`} className="flex flex-col gap-1">
                    <span className="tag-news self-start mb-1">{item.tag}</span>
                    <h3 className="text-sm font-semibold text-text-primary group-hover:text-brand leading-snug transition-colors"
                      style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                      {item.title}
                    </h3>
                    <p className="meta">{item.author} · {item.date}</p>
                  </a>
                </li>
              ))}
            </ul>
          </aside>

          {/* CENTER — Hero Feature */}
          <div className="reveal flex flex-col gap-4">
            {hero.breaking && <span className="tag-breaking self-start">Breaking</span>}
            <a href={`/news/${hero.slug}`} className="group">
              <ImageThumb
                category="news"
                alt={hero.title}
                seed={hero.slug}
                className="rounded-xl mb-4"
              />
              <h1 className="text-2xl font-bold text-text-primary group-hover:text-brand leading-tight mb-2 transition-colors"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                {hero.title}
              </h1>
            </a>
            <p className="text-sm text-text-secondary leading-relaxed">{hero.excerpt}</p>
            <div className="flex items-center gap-2 text-sm text-text-secondary">
              <div className="w-6 h-6 rounded-full bg-brand/10 flex items-center justify-center text-brand text-xs font-bold">
                {hero.author[0]}
              </div>
              <span className="font-medium text-text-primary">{hero.author}</span>
              <span>·</span>
              <span>{hero.date}</span>
              <span>·</span>
              <span>{hero.readTime} read</span>
            </div>
          </div>

          {/* RIGHT — Most Read */}
          <aside className="border-l border-surface-border pl-6">
            <div className="section-header">
              <h2 className="section-title">Most Read</h2>
            </div>
            <ol className="flex flex-col divide-y divide-surface-border">
              {mostRead.map((title, i) => (
                <li key={i} className={`reveal stagger-${i + 1} py-3 flex gap-3 group cursor-pointer`}>
                  <span className="font-bold text-xl text-surface-border flex-shrink-0 w-6 leading-snug mt-0.5"
                    style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                    {i + 1}
                  </span>
                  <p className="text-sm font-medium text-text-primary group-hover:text-brand leading-snug transition-colors">
                    {title}
                  </p>
                </li>
              ))}
            </ol>
          </aside>

        </div>
      </div>
    </section>
  )
}
