import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import MarketTicker from '@/components/sections/MarketTicker'

export const metadata = {
  title: 'About CoinLineup — Your Trusted Crypto News Source',
  description: 'Learn about CoinLineup\'s mission, editorial standards, and the team behind your go-to crypto news source.',
}

const team = [
  { name: 'Yuki Matsuda', role: 'Senior News Writer', bio: 'Former fintech analyst covering DeFi and regulatory developments across Asia-Pacific.' },
  { name: 'Marcus Reid', role: 'Markets Analyst', bio: 'Technical analyst with 8 years of experience in traditional finance and crypto markets.' },
  { name: 'Sarah Chen', role: 'Research Editor', bio: 'Blockchain researcher focused on layer-2 scaling solutions and cross-chain infrastructure.' },
  { name: 'Editorial Team', role: 'CoinLineup Editors', bio: 'A dedicated team ensuring all content meets our accuracy, timeliness, and quality standards.' },
]

const values = [
  { icon: '🎯', title: 'Accuracy First', desc: 'Every fact is verified before publication. We correct errors promptly and transparently.' },
  { icon: '⚡', title: 'Timely Coverage', desc: 'Breaking news within minutes of development. Markets move fast — so do we.' },
  { icon: '📖', title: 'Educational Mission', desc: 'We believe everyone deserves access to clear, jargon-free crypto education.' },
  { icon: '🔍', title: 'Editorial Independence', desc: 'Our editorial decisions are not influenced by advertisers or commercial partners.' },
]

export default function AboutPage() {
  return (
    <>
      <Header />
      <div className="h-14" />
      <MarketTicker />

      <main className="bg-surface-secondary min-h-screen">
        {/* Hero */}
        <div className="bg-surface border-b border-surface-border py-16">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
            <div className="w-14 h-14 rounded-2xl bg-brand flex items-center justify-center mx-auto mb-6">
              <span className="text-white font-bold text-2xl" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>C</span>
            </div>
            <h1 className="text-3xl font-bold text-text-primary mb-4" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              About CoinLineup
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              CoinLineup is your trusted destination for cryptocurrency news, in-depth market analysis, and educational guides.
              We serve over 50,000 readers monthly with accurate, timely, and accessible crypto content.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-12">

          {/* Mission */}
          <section className="bg-surface rounded-2xl border border-surface-border p-8">
            <h2 className="text-xl font-bold text-text-primary mb-4" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Our Mission
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed mb-4">
              We started CoinLineup because we saw a gap: most crypto news was either too technical for newcomers or too superficial for experienced participants. Our mission is to bridge that gap — delivering reporting that respects the intelligence of our readers while remaining accessible to those just entering the space.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed">
              We cover five core content pillars: <strong className="text-text-primary">News</strong> (breaking developments and analysis), <strong className="text-text-primary">Markets</strong> (price action and technical analysis), <strong className="text-text-primary">Guides</strong> (educational content for all levels), <strong className="text-text-primary">Projects</strong> (deep dives into the protocols and teams building the future), and curated <strong className="text-text-primary">Sponsored</strong> content from trusted partners.
            </p>
          </section>

          {/* Values */}
          <section>
            <h2 className="text-xl font-bold text-text-primary mb-5" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Our Values
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {values.map((v, i) => (
                <div key={i} className="bg-surface rounded-xl border border-surface-border p-5">
                  <div className="text-2xl mb-3">{v.icon}</div>
                  <h3 className="text-sm font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{v.title}</h3>
                  <p className="text-xs text-text-secondary leading-relaxed">{v.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Team */}
          <section>
            <h2 className="text-xl font-bold text-text-primary mb-5" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>
              Meet the Team
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {team.map((member, i) => (
                <div key={i} className="bg-surface rounded-xl border border-surface-border p-5 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-brand/10 flex items-center justify-center text-brand font-bold flex-shrink-0">
                    {member.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-text-primary" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{member.name}</p>
                    <p className="text-xs text-brand mb-1.5">{member.role}</p>
                    <p className="text-xs text-text-secondary leading-relaxed">{member.bio}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Stats */}
          <section className="bg-brand rounded-2xl p-8 text-center text-white">
            <h2 className="text-xl font-bold mb-6" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>CoinLineup by the Numbers</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {[
                { n: '50K+', l: 'Monthly Readers' },
                { n: '2,300+', l: 'Verified Reviews' },
                { n: '4.8/5', l: 'Reader Rating' },
                { n: '2022', l: 'Founded' },
              ].map((s, i) => (
                <div key={i}>
                  <p className="text-2xl font-bold" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>{s.n}</p>
                  <p className="text-xs text-blue-200 mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Contact CTA */}
          <section className="bg-surface rounded-2xl border border-surface-border p-8 text-center">
            <h2 className="text-xl font-bold text-text-primary mb-2" style={{ fontFamily: 'var(--font-plus-jakarta)' }}>Get in Touch</h2>
            <p className="text-sm text-text-secondary mb-6">
              Press inquiries, partnership opportunities, or content feedback — we&apos;d love to hear from you.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="/contact" className="px-6 py-3 bg-brand hover:bg-brand-dark text-white text-sm font-semibold rounded-xl transition-colors">
                Contact Us
              </a>
              <a href="/advertise" className="px-6 py-3 bg-surface border border-surface-border text-text-secondary hover:text-text-primary text-sm font-medium rounded-xl transition-colors">
                Advertise with Us
              </a>
            </div>
          </section>

        </div>
      </main>

      <Footer />
    </>
  )
}
