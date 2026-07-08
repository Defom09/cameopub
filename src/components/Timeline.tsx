import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'
import { Phone, Settings, Palette, Radio, BarChart3 } from 'lucide-react'

const steps = [
  { icon: Phone, title: 'Vous nous contactez', desc: 'Par téléphone, WhatsApp ou formulaire' },
  { icon: Settings, title: 'Nous définissons votre campagne', desc: 'Zones, durée et objectifs' },
  { icon: Palette, title: 'Création du contenu', desc: 'Design et animation de votre visuel' },
  { icon: Radio, title: 'Diffusion', desc: 'Votre pub roule dans la ville' },
  { icon: BarChart3, title: 'Rapport complet', desc: 'Statistiques et impressions détaillées' },
]

export default function Timeline() {
  const titleRef = useScrollAnimation('fadeUp')
  const containerRef = useStaggerAnimation('.timeline-step', 'fadeUp', 0.15)

  return (
    <section id="process" className="section-padding bg-white relative">
      <div className="container-main">
        <div ref={titleRef} className="text-center mb-20">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Comment ça <span className="text-primary">fonctionne</span>
          </h2>
          <p className="text-secondary/60 text-lg">De l'idée à la diffusion en 5 étapes</p>
        </div>

        <div ref={containerRef} className="relative max-w-3xl mx-auto">
          <div className="timeline-line hidden md:block" />

          {steps.map((step, i) => (
            <div
              key={step.title}
              className={`timeline-step relative flex items-start gap-6 mb-12 last:mb-0 ${
                i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse md:text-right'
              }`}
            >
              {/* Icon */}
              <div className="relative z-10 flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center shadow-[0_8px_30px_rgba(229,9,47,0.3)]">
                  <step.icon size={24} />
                </div>
              </div>

              {/* Content */}
              <div className={`flex-1 pt-2 ${i % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                <div className="card-premium p-6 inline-block">
                  <h3
                    className="text-lg font-bold text-secondary mb-1"
                    style={{ fontFamily: 'var(--font-title)' }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-secondary/60 text-sm">{step.desc}</p>
                </div>
              </div>

              {/* Arrow */}
              {i < steps.length - 1 && (
                <div className="absolute left-7 md:left-1/2 md:-translate-x-1/2 -bottom-6 text-primary/30 text-2xl hidden md:block">
                  ↓
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
