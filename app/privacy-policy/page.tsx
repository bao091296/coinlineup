import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'

export const metadata = { title: 'Privacy Policy — CoinLineup' }

export default function Page() {
  return (
    <>
      <Header />
      <div className="h-14" />
      <main className="bg-surface-secondary min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <div className="bg-surface rounded-2xl border border-surface-border p-8">
            <h1 className="text-2xl font-bold text-text-primary mb-4" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Privacy Policy</h1>
            <p className="text-sm text-text-secondary leading-relaxed">This page is coming soon. Please check back later or <a href="/contact" className="text-brand hover:underline">contact us</a> for more information.</p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
