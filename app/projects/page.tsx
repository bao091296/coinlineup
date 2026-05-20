import { ARTICLES } from '@/lib/data'
import CategoryListPage from '@/components/templates/CategoryListPage'

export const metadata = { title: 'Crypto Projects — CoinLineup', description: 'Reviews, deep dives, and coverage of the most promising blockchain projects.' }

export default function ProjectsPage() {
  const articles = ARTICLES.filter(a => a.category === 'projects')
  return <CategoryListPage category="projects" title="Projects" description="In-depth reviews, deep dives, and analysis of the most promising blockchain and crypto projects." articles={articles} />
}
