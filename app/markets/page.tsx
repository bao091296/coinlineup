import { ARTICLES } from '@/lib/data'
import CategoryListPage from '@/components/templates/CategoryListPage'

export const metadata = { title: 'Crypto Markets — CoinLineup', description: 'Cryptocurrency market analysis, price predictions, and trading insights.' }

export default function MarketsPage() {
  const articles = ARTICLES.filter(a => a.category === 'markets')
  return <CategoryListPage category="markets" title="Markets" description="In-depth market analysis, price predictions, and technical insights for major cryptocurrencies." articles={articles} />
}
