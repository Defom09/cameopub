'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useQuoteModal } from './quote-modal-provider'
import { asset } from '@/lib/asset'

function StatCounter({ stat }: { stat: { value: number; label: string; suffix: string } }) {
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
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-heading font-bold text-primary mb-1">
        {formatted}
        {stat.suffix}
      </div>
      <p className="text-sm text-muted-foreground">{stat.label}</p>
    </div>
  )
}

export function Hero() {
  const { openQuoteModal } = useQuoteModal()

  const scrollToPortfolio = () => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
  }

  const stats = [
    { value: 12000000, label: 'Impressions Mensuelles', suffix: '+' },
    { value: 150, label: 'Campagnes Actives', suffix: '+' },
    { value: 500, label: 'Couverture de Flotte', suffix: 'km' },
  ]

  return (
    <section className="relative w-full overflow-hidden px-4 pb-8 md:pb-10">
      <div className="absolute inset-0">
        <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${asset('/hero-truck.png')})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-transparent opacity-50" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center pt-4 md:pt-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-2 md:mt-4"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold tracking-tight mb-3">
            <span className="block text-foreground leading-[0.9]">Publicité LED</span>
            <span className="block text-primary leading-[0.9] -mt-1">Mobile</span>
            <span className="block text-foreground leading-[0.9] -mt-1">Révolutionnée</span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto mb-5"
        >
          Transformez la visibilité de votre marque au Maroc avec des campagnes LED dynamiques qui captivent et génèrent des résultats.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-6"
        >
          <button
            type="button"
            onClick={openQuoteModal}
            className="px-8 py-3 bg-primary text-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 active:scale-95"
          >
            Commencer Maintenant
          </button>
          <button
            type="button"
            onClick={scrollToPortfolio}
            className="px-8 py-3 border border-white/20 text-foreground font-semibold rounded-lg hover:bg-white/5 transition-all duration-300 hover:border-white/40"
          >
            Voir Nos Réalisations
          </button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 md:p-6 rounded-xl glass mb-2"
        >
          {stats.map((stat, index) => (
            <StatCounter key={index} stat={stat} />
          ))}
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 hidden md:block"
      >
        <ChevronDown size={28} className="text-primary" />
      </motion.div>
    </section>
  )
}
