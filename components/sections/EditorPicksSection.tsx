import ImageThumb from '@/components/ui/ImageThumb'

const picks = [
  { title: 'Why Ethereum Staking Is Quietly Dominating', tag: 'Analysis', category: 'markets', slug: 'eth-staking-dominating' },
  { title: 'The Real Story Behind XRP vs FedNow',       tag: 'Deep Dive', category: 'news',    slug: 'xrp-fednow-story' },
  { title: 'Inside Meme Coin Liquidity Cycles',         tag: 'Markets',   category: 'markets', slug: 'meme-coin-liquidity' },
]

const topics = [
  { name: 'Bitcoin (BTC)', icon: '₿', href: '/topics/bitcoin',    color: 'bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300 border-orange-200 dark:border-orange-800' },
  { name: 'Ethereum (ETH)', icon: 'Ξ', href: '/topics/ethereum',   color: 'bg-blue-50 dark:bg-blue-950/40 text-blue-700 dark:text-blue-300 border-blue-200 dark:border-blue-800' },
  { name: 'DeFi',           icon: '⬡', href: '/topics/defi',       color: 'bg-purple-50 dark:bg-purple-950/40 text-purple-700 dark:text-purple-300 border-purple-200 dark:border-purple-800' },
  { name: 'AI Crypto',      icon: '◈', href: '/topics/ai-crypto',  color: 'bg-cyan-50 dark:bg-cyan-950/40 text-cyan-700 dark:text-cyan-300 border-cyan-200 dark:border-cyan-800' },
  { name: 'Meme Coins',     icon: '◉', href: '/topics/meme-coins', color: 'bg-pink-50 dark:bg-pink-950/40 text-pink-700 dark:text-pink-300 border-pink-200 dark:border-pink-800' },
  { name: 'Altcoins',       icon: '◎', href: '/topics/altcoins',   color: 'bg-green-50 dark:bg-green-950/40 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800' },
]

export function EditorPicksSection() {
  return (
    <section className="bg-surface border-b border-surface-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal section-header">
          <h2 className="section-title">Editor&apos;s Picks</h2>
          <a href="/news" className="view-all">View All</a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {picks.map((p, i) => (
            <a key={i} href="/news" className={`reveal stagger-${i + 1} card-sm group overflow-hidden`}>
              <ImageThumb category={p.category} alt={p.title} seed={p.slug} />
              <div className="p-4">
                <span className={p.category === 'news' ? 'tag-news' : 'tag-markets'}>{p.tag}</span>
                <h3 className="mt-2 text-sm font-semibold text-text-primary group-hover:text-brand leading-snug transition-colors"
                  style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
                  {p.title}
                </h3>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ExploreTopicsSection() {
  return (
    <section className="bg-surface-secondary border-b border-surface-border py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="reveal section-header">
          <h2 className="section-title">Explore Topics</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          {topics.map((t, i) => (
            <a key={i} href={t.href}
              className={`reveal stagger-${i + 1} inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border font-medium text-sm hover:shadow-sm transition-all duration-150 ${t.color}`}>
              <span className="text-base">{t.icon}</span>
              {t.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
