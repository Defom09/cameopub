import { MapPin, Target, Monitor } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'

const features = [
  {
    icon: MapPin,
    title: 'Hyper visibilité',
    number: '+120',
    unit: 'km',
    description: 'par jour',
    details: 'Nos camions parcourent les axes les plus fréquentés de la ville pour une exposition maximale.',
  },
  {
    icon: Target,
    title: 'Ciblage intelligent',
    number: null,
    unit: null,
    description: 'Zones · Quartiers · Événements',
    details: 'Ciblez précisément vos zones de diffusion : quartiers, centres commerciaux, événements.',
  },
  {
    icon: Monitor,
    title: 'Écran LED 4K',
    number: '4K',
    unit: '',
    description: 'Haute définition',
    details: 'Support vidéo, publicité dynamique et visibilité nocturne exceptionnelle.',
  },
]

export default function WhyCameoPub() {
  const titleRef = useScrollAnimation('fadeUp')
  const gridRef = useStaggerAnimation('.feature-card', 'fadeUp', 0.2)

  return (
    <section id="why" className="section-padding bg-premium relative overflow-hidden">
      <div className="blob w-80 h-80 bg-primary/10 top-0 right-0" />
      <div className="blob w-60 h-60 bg-accent/10 bottom-0 left-0" />

      <div className="container-main relative">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Pourquoi les marques choisissent{' '}
            <span className="text-primary">CameoPub</span>
          </h2>
          <p className="text-secondary/60 text-lg max-w-2xl mx-auto">
            La référence de la publicité mobile LED au Maroc
          </p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className="feature-card card-premium p-8 md:p-10 group"
              data-cursor-hover
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <f.icon className="text-primary" size={28} />
              </div>

              <h3
                className="text-xl font-bold text-secondary mb-4"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                {f.title}
              </h3>

              {f.number && (
                <div className="mb-2">
                  <span className="text-5xl font-bold text-primary font-numbers">{f.number}</span>
                  {f.unit && (
                    <span className="text-2xl font-bold text-secondary/40 ml-1 font-numbers">{f.unit}</span>
                  )}
                </div>
              )}

              <p className="text-secondary/50 font-medium mb-4">{f.description}</p>
              <p className="text-secondary/60 text-sm leading-relaxed">{f.details}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
