import { ARTICLES, getArticle } from '@/lib/data'
import ArticleDetailPage from '@/components/templates/ArticleDetailPage'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return ARTICLES.filter(a => a.category === 'sponsored').map(a => ({ slug: a.slug }))
}

export default async function SponsoredArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()
  const related = ARTICLES.filter(a => a.category !== 'sponsored' && a.featured).slice(0, 3)
  return <ArticleDetailPage article={article} related={related} />
}
