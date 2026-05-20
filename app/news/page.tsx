import { ARTICLES } from '@/lib/data'
import CategoryListPage from '@/components/templates/CategoryListPage'

export const metadata = { title: 'Crypto News — CoinLineup', description: 'Latest cryptocurrency news, market updates, and breaking stories.' }

export default function NewsPage() {
  const articles = ARTICLES.filter(a => a.category === 'news')
  return <CategoryListPage category="news" title="News" description="Latest cryptocurrency news, market updates, and breaking stories from the crypto ecosystem." articles={articles} />
}
