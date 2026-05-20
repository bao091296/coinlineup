import { ARTICLES } from '@/lib/data'
import CategoryListPage from '@/components/templates/CategoryListPage'

export const metadata = { title: 'Crypto Guides — CoinLineup', description: 'Step-by-step crypto guides for beginners and advanced users.' }

export default function GuidesPage() {
  const articles = ARTICLES.filter(a => a.category === 'guides')
  return <CategoryListPage category="guides" title="Guides" description="Step-by-step learning guides, tutorials, and educational content for every level of crypto knowledge." articles={articles} />
}
