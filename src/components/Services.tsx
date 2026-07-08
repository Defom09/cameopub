import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'
import { Check, Star } from 'lucide-react'

const packages = [
  {
    name: 'Starter',
    duration: '1 Jour',
    zones: '2 Zones',
    features: ['Diffusion 8h', '2 quartiers au choix', 'Rapport basique', 'Support WhatsApp'],
    popular: false,
  },
  {
    name: 'Business',
    duration: '3 Jours',
    zones: '8 Zones',
    features: ['Diffusion 3 jours', '8 quartiers ciblés', 'Création visuel incluse', 'Rapport détaillé', 'Suivi GPS en temps réel'],
    popular: true,
  },
  {
    name: 'Premium',
    duration: '7 Jours',
    zones: 'Toute la ville',
    features: ['Couverture complète', 'Toute la ville', 'Contenu vidéo 4K', 'Account manager dédié', 'Rapport analytics complet', 'Relances incluses'],
    popular: false,
  },
]

export default function Services() {
  const titleRef = useScrollAnimation('fadeUp')
  const gridRef = useStaggerAnimation('.pricing-card', 'scaleIn', 0.15)

  return (
    <section id="services" className="section-padding bg-premium relative overflow-hidden">
      <div className="blob w-72 h-72 bg-accent/10 top-10 left-10" />

      <div className="container-main relative">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Nos <span className="text-primary">formules</span>
          </h2>
          <p className="text-secondary/60 text-lg">Des packages adaptés à chaque ambition</p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-8 items-stretch">
          {packages.map((pkg) => (
            <div
              key={pkg.name}
              className={`pricing-card relative card-premium p-8 flex flex-col ${
                pkg.popular ? 'gradient-border ring-2 ring-primary/20 md:-translate-y-4' : ''
              }`}
              data-cursor-hover
            >
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-secondary text-xs font-bold px-4 py-1.5 rounded-full flex items-center gap-1">
                  <Star size={12} fill="currentColor" />
                  Most Popular
                </div>
              )}

              <h3
                className="text-2xl font-extrabold text-secondary mb-1"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                {pkg.name}
              </h3>

              <div className="mb-6">
                <span className="text-4xl font-bold text-primary font-numbers">{pkg.duration}</span>
                <p className="text-secondary/50 mt-1">{pkg.zones}</p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-secondary/70">
                    <Check size={16} className="text-primary mt-0.5 flex-shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                data-cursor-hover
                className={`text-center py-3 rounded-full font-semibold transition-all ${
                  pkg.popular
                    ? 'btn-primary'
                    : 'btn-outline-dark w-full block'
                }`}
              >
                Demander un devis
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
