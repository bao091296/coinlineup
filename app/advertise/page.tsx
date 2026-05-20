import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'

export const metadata = { title: 'Advertise — CoinLineup' }

export default function AdvertisePage() {
  return (
    <>
      <Header />
      <div className="h-14" />
      <main className="bg-surface-secondary min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
          <div className="bg-surface rounded-2xl border border-surface-border p-8">
            <h1 className="text-2xl font-bold text-text-primary mb-4"
              style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Advertise with CoinLineup
            </h1>
            <p className="text-sm text-text-secondary leading-relaxed mb-6">
              Reach 50,000+ monthly crypto enthusiasts across news, markets, guides, and projects.
              Our audience is highly engaged, crypto-native, and spans all experience levels.
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
              {[['50K+','Monthly readers'],['4.8/5','Reader rating'],['5','Content pillars'],['2022','Founded']].map(([n, l]) => (
                <div key={l} className="bg-surface-secondary rounded-xl p-4 text-center">
                  <p className="text-xl font-bold text-text-primary" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{n}</p>
                  <p className="text-xs text-text-muted mt-1">{l}</p>
                </div>
              ))}
            </div>
            <a href="/contact"
              className="inline-block px-6 py-3 bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-xl transition-colors">
              Contact our team
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
