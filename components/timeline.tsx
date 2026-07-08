'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

function StatCard({ stat, index }: { stat: { value: number; label: string; description: string }; index: number }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = stat.value / 100
    const interval = setInterval(() => {
      start += increment
      if (start >= stat.value) {
        setCount(stat.value)
        clearInterval(interval)
      } else {
        setCount(Math.floor(start))
      }
    }, 20)

    return () => clearInterval(interval)
  }, [stat.value])

  const formatted = count.toLocaleString()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true, margin: '-50px' }}
      whileHover={{ scale: 1.05 }}
      className="p-8 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30 transition-all duration-300 text-center glow-red"
    >
      <div className="text-4xl md:text-5xl font-heading font-bold text-primary mb-3">
        {formatted}
        {stat.value >= 1000 ? '' : '%'}
        {stat.value < 100 && stat.value !== 95 ? '+' : ''}
      </div>
      <p className="text-lg font-semibold text-foreground mb-2">{stat.label}</p>
      <p className="text-sm text-muted-foreground">{stat.description}</p>
    </motion.div>
  )
}

const stats = [
  {
    value: 5000,
    label: 'Véhicules Déployés',
    description: 'Au Maroc',
  },
  {
    value: 250,
    label: 'Millions+',
    description: 'Impressions Mensuelles',
  },
  {
    value: 95,
    label: 'Taux de Succès Campagne',
    description: 'Au-delà des attentes',
  },
  {
    value: 8,
    label: 'Ans',
    description: 'De leadership secteur',
  },
]

export function Timeline() {
  return (
    <section className="px-4 relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Background Elements */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-20 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        </div>

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-6 relative z-10"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Par les <span className="text-primary">Chiffres</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Métriques de performance leaders du secteur qui démontrent notre impact.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
        >
          {stats.map((stat, index) => (
            <StatCard key={index} stat={stat} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
