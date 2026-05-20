import { ARTICLES } from '@/lib/data'
import CategoryListPage from '@/components/templates/CategoryListPage'

type Category = 'news' | 'markets' | 'guides' | 'projects' | 'sponsored'

const TOPIC_MAP: Record<string, { title: string; category: Category }> = {
  bitcoin:     { title: 'Bitcoin (BTC)',  category: 'markets' },
  ethereum:    { title: 'Ethereum (ETH)', category: 'markets' },
  defi:        { title: 'DeFi',           category: 'news' },
  'ai-crypto': { title: 'AI Crypto',      category: 'projects' },
  'meme-coins':{ title: 'Meme Coins',     category: 'markets' },
  altcoins:    { title: 'Altcoins',       category: 'markets' },
}

export async function generateStaticParams() {
  return Object.keys(TOPIC_MAP).map(t => ({ topic: t }))
}

export default async function TopicPage({ params }: { params: Promise<{ topic: string }> }) {
  const { topic } = await params
  const config = TOPIC_MAP[topic]
  if (!config) {
    return <CategoryListPage category="news" title={topic} description={`Articles about ${topic}`} articles={ARTICLES.slice(0, 6)} />
  }
  const articles = ARTICLES.filter(a => a.category === config.category)
  return (
    <CategoryListPage
      category={config.category}
      title={config.title}
      description={`Latest ${config.title} news, analysis, and guides.`}
      articles={articles}
    />
  )
}
