import { Star } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'

const testimonials = [
  {
    name: 'Karim Benali',
    company: 'Restaurant Le Riad',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&q=80',
    quote: 'Grâce à CameoPub, notre ouverture a généré un trafic exceptionnel. Le camion LED a attiré des centaines de clients dès le premier jour.',
    stars: 5,
  },
  {
    name: 'Sara El Amrani',
    company: 'Inwi Maroc',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&q=80',
    quote: 'Une visibilité incroyable pour notre lancement 5G. L\'équipe est professionnelle et les rapports détaillés nous ont permis de mesurer l\'impact.',
    stars: 5,
  },
  {
    name: 'Youssef Tazi',
    company: 'Auto Premium',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&q=80',
    quote: 'Le meilleur investissement publicitaire que nous ayons fait. ROI visible dès la première semaine de campagne.',
    stars: 5,
  },
]

export default function Testimonials() {
  const titleRef = useScrollAnimation('fadeUp')
  const gridRef = useStaggerAnimation('.testimonial-card', 'fadeUp', 0.15)

  return (
    <section id="testimonials" className="section-padding bg-white">
      <div className="container-main">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Ce qu'ils en <span className="text-primary">disent</span>
          </h2>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="testimonial-card card-premium p-8 flex flex-col"
              data-cursor-hover
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.stars }).map((_, i) => (
                  <Star key={i} size={16} className="text-accent" fill="currentColor" />
                ))}
              </div>

              <p className="text-secondary/70 leading-relaxed flex-1 mb-6 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-3 pt-4 border-t border-black/5">
                <img
                  src={t.photo}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <div className="font-bold text-secondary text-sm" style={{ fontFamily: 'var(--font-title)' }}>
                    {t.name}
                  </div>
                  <div className="text-secondary/50 text-xs">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
