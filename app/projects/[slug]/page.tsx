import { ARTICLES, getArticle } from '@/lib/data'
import ArticleDetailPage from '@/components/templates/ArticleDetailPage'
import { notFound } from 'next/navigation'

export async function generateStaticParams() {
  return ARTICLES.filter(a => a.category === 'projects').map(a => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)
  return {
    title: article ? `${article.title} — CoinLineup` : 'Not Found',
    description: article?.excerpt,
  }
}

export default async function ProjectsArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()
  const related = ARTICLES.filter(a => a.category === 'projects' && a.slug !== article.slug).slice(0, 3)
  return <ArticleDetailPage article={article} related={related} />
}
