import { useCounter } from '../hooks/useCounter'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const stats = [
  { end: 150, format: (n: number) => `${Math.floor(n)}+`, label: 'Campagnes' },
  { end: 32, format: (n: number) => `${Math.floor(n)}`, label: 'Quartiers' },
  { end: 98, format: (n: number) => `${Math.floor(n)}%`, label: 'Clients satisfaits' },
  { end: 12, format: (n: number) => `${Math.floor(n)}M+`, label: 'Impressions' },
]

function StatBlock({ end, format, label }: typeof stats[0]) {
  const { ref, count } = useCounter({ end, duration: 2500 })

  return (
    <div ref={ref} className="text-center">
      <div className="text-5xl md:text-6xl font-bold text-white mb-2 font-numbers">
        {format(count)}
      </div>
      <div className="text-white/50 text-sm uppercase tracking-wider">{label}</div>
    </div>
  )
}

export default function Statistics() {
  const titleRef = useScrollAnimation('fadeUp')

  return (
    <section id="stats" className="section-padding bg-dark relative overflow-hidden">
      <div className="blob w-96 h-96 bg-primary/15 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />

      <div className="container-main relative">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Des chiffres qui{' '}
            <span className="text-accent">parlent</span>
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((s) => (
            <StatBlock key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  )
}
