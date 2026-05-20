import ImageThumb from '@/components/ui/ImageThumb'
import { ARTICLES, Article } from '@/lib/data'

function Pillar({ category, title, viewHref }: {
  category: Article['category'], title: string, viewHref: string
}) {
  const featured = ARTICLES.find(a => a.category === category && a.featured)
  const rest      = ARTICLES.filter(a => a.category === category && !a.featured).slice(0, 3)
  const tagMap: Record<string, string> = {
    news: 'tag-news', guides: 'tag-guides', markets: 'tag-markets',
    projects: 'tag-projects', sponsored: 'tag-sponsored',
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="section-header">
        <h2 className="section-title">{title}</h2>
        <a href={viewHref} className="view-all">View All</a>
      </div>

      {featured && (
        <a href={`/${category}/${featured.slug}`} className="card group overflow-hidden">
          <ImageThumb category={category} alt={featured.title} seed={featured.slug} />
          <div className="p-4">
            <span className={tagMap[category]}>{featured.tag}</span>
            <h3 className="mt-2 font-bold text-sm text-text-primary group-hover:text-brand leading-snug transition-colors"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              {featured.title}
            </h3>
            <p className="meta mt-2">{featured.author} · {featured.date} · {featured.readTime} read</p>
          </div>
        </a>
      )}

      <div className="flex flex-col gap-2">
        {rest.map((a, i) => (
          <a key={i} href={`/${category}/${a.slug}`} className="card-sm flex gap-3 p-3 group">
            <div className="flex-shrink-0 w-16">
              <ImageThumb category={category} alt={a.title} seed={a.slug} compact />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-semibold text-text-primary group-hover:text-brand leading-snug transition-colors line-clamp-2"
                style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                {a.title}
              </h4>
              <p className="meta mt-1">{a.date}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  )
}

export default function ContentGridSection() {
  const pillars = [
    { category: 'news'      as const, title: 'News',      viewHref: '/news' },
    { category: 'markets'   as const, title: 'Markets',   viewHref: '/markets' },
    { category: 'projects'  as const, title: 'Projects',  viewHref: '/projects' },
    { category: 'sponsored' as const, title: 'Sponsored', viewHref: '/sponsored' },
  ]
  return (
    <section className="bg-surface-secondary border-b border-surface-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
          {pillars.map((p, i) => (
            <div key={i} className={`reveal stagger-${i + 1}`}>
              <Pillar {...p} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
