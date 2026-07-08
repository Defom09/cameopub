'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, Moon } from 'lucide-react'

const features = [
  {
    icon: MapPin,
    title: 'Zones & Quartiers',
    description: 'Ciblage géographique précis dans les zones commerciales clés du Maroc et les quartiers à fort trafic pour un impact maximal.',
    number: '01',
  },
  {
    icon: Calendar,
    title: 'Campagnes Événementielles',
    description: 'Campagnes publicitaires dynamiques en temps réel synchronisées avec les événements majeurs et les pics saisonniers.',
    number: '02',
  },
  {
    icon: Moon,
    title: 'Visibilité Nocturne',
    description: 'Les écrans LED haute luminosité garantissent que votre message atteint les audiences 24h/24, même dans des conditions de faible luminosité.',
    number: '03',
  },
]

export function Features() {
  return (
    <section className="px-4 bg-background" id="features">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold mb-3">
            Pourquoi Choisir <span className="text-primary">CameoPub</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Emplacement stratégique, technologie premium et résultats mesurables pour votre marque.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true, margin: '-50px' }}
                className="group relative p-6 rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30 transition-all duration-300"
              >
                <div className="absolute top-5 right-5 text-4xl font-heading font-bold text-white/5 group-hover:text-primary/10 transition-colors">
                  {feature.number}
                </div>
                <div className="mb-4 p-3 w-fit rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                  <Icon size={28} className="text-primary" />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2 text-foreground">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
