'use client'

import { motion } from 'framer-motion'
import { Zap, Target, BarChart3, Calendar } from 'lucide-react'

const services = [
  {
    icon: Zap,
    title: 'Campagnes LED Dynamiques',
    description: 'Écrans LED pleine couleur accrocheurs alimentés par des mises à jour de contenu en temps réel et une intégration transparente avec votre stratégie marketing.',
  },
  {
    icon: Target,
    title: 'Ciblage Précis',
    description: 'Publicité géolocalisée qui atteint vos clients idéaux dans des quartiers, zones spécifiques et aux moments opportuns.',
  },
  {
    icon: BarChart3,
    title: 'Analyse des Campagnes',
    description: 'Métriques en temps réel et suivi des performances pour mesurer les impressions, l\'engagement et le ROI sur toutes les campagnes.',
  },
  {
    icon: Calendar,
    title: 'Planification Flexible',
    description: 'Gestion des campagnes pour toute durée, des promotions ponctuelles aux programmes de visibilité de marque à long terme.',
  },
]

export function Services() {
  return (
    <section id="services" className="px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-3">
            Nos <span className="text-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Solutions de publicité LED mobile complètes et adaptées pour amplifier la présence de votre marque.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="group p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30 transition-all duration-300"
              >
                <div className="mb-4 p-3 w-fit rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon size={28} className="text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold mb-2 text-foreground">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
