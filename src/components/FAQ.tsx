import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

const faqs = [
  {
    q: 'Quels sont vos tarifs ?',
    a: 'Nos tarifs varient selon la durée, les zones et le type de contenu. Contactez-nous pour un devis personnalisé adapté à votre budget et vos objectifs.',
  },
  {
    q: 'Dans quelles villes intervenez-vous ?',
    a: 'Nous opérons actuellement à Casablanca, Rabat et Marrakech. Fès et Tanger seront disponibles prochainement.',
  },
  {
    q: 'Quelle est la durée minimale d\'une campagne ?',
    a: 'La durée minimale est d\'une journée complète (8h de diffusion). Nous recommandons 3 jours minimum pour un impact optimal.',
  },
  {
    q: 'Le contenu est-il inclus ?',
    a: 'Oui, à partir de la formule Business, la création de votre visuel ou vidéo publicitaire est incluse. Notre équipe créative s\'occupe de tout.',
  },
  {
    q: 'Puis-je suivre le camion en temps réel ?',
    a: 'Absolument. Nos formules Business et Premium incluent un suivi GPS en temps réel pour que vous puissiez voir exactement où diffuse votre publicité.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0)
  const titleRef = useScrollAnimation('fadeUp')

  return (
    <section id="faq" className="section-padding bg-premium relative">
      <div className="container-main max-w-3xl">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Questions <span className="text-primary">fréquentes</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="card-premium overflow-hidden"
              data-cursor-hover
            >
              <button
                className="w-full flex items-center justify-between p-6 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span
                  className="font-bold text-secondary pr-4"
                  style={{ fontFamily: 'var(--font-title)' }}
                >
                  {faq.q}
                </span>
                <ChevronDown
                  size={20}
                  className={`text-primary flex-shrink-0 transition-transform duration-300 ${
                    open === i ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 pb-6 text-secondary/60 leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
