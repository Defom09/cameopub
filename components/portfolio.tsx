'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import Image from 'next/image'
import { Play } from 'lucide-react'

const portfolioItems = [
  {
    id: 1,
    title: 'Campagne Mode Luxe',
    category: 'Mode',
    image: '/portfolio/1.jpg',
    video: true,
  },
  {
    id: 2,
    title: 'Promotion Festival Commercial',
    category: 'Commerce',
    image: '/portfolio/2.jpg',
    video: false,
  },
  {
    id: 3,
    title: 'Événement de Lancement Technologique',
    category: 'Technologie',
    image: '/portfolio/3.jpg',
    video: true,
  },
  {
    id: 4,
    title: 'Développement Immobilier',
    category: 'Immobilier',
    image: '/portfolio/4.jpg',
    video: false,
  },
  {
    id: 5,
    title: 'Sensibilisation à la Marque Automobile',
    category: 'Automobile',
    image: '/portfolio/5.jpg',
    video: true,
  },
  {
    id: 6,
    title: 'Lancement Gastronomique',
    category: 'Restauration',
    image: '/portfolio/6.jpg',
    video: false,
  },
]

export function Portfolio() {
  const [selectedCategory, setSelectedCategory] = useState('Tous')

  const categories = ['Tous', 'Mode', 'Commerce', 'Technologie', 'Immobilier', 'Automobile', 'Restauration']

  const filteredItems =
    selectedCategory === 'Tous'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === selectedCategory)

  return (
    <section id="portfolio" className="px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Nos <span className="text-primary">Réalisations</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Campagnes réussies dans différents secteurs et régions.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-wrap justify-center gap-3 mb-6"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full font-medium transition-all duration-300 ${
                selectedCategory === category
                  ? 'bg-primary text-foreground shadow-lg shadow-primary/50'
                  : 'bg-white/5 text-muted-foreground border border-white/10 hover:border-primary/30 hover:bg-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Masonry Gallery */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.5 }}
              whileHover={{ scale: 1.02 }}
              className="group relative rounded-xl overflow-hidden border border-white/10 hover:border-primary/30 transition-all duration-300 h-80 cursor-pointer"
            >
              {/* Image Placeholder (Replace with actual images) */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-300" />

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-10">
                {item.video && (
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    className="mb-4 p-4 rounded-full bg-primary/20 group-hover:bg-primary/40 transition-colors"
                  >
                    <Play size={24} className="text-primary fill-primary" />
                  </motion.div>
                )}
                <h3 className="text-xl font-heading font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.category}</p>
              </div>

              {/* Hover Info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileHover={{ opacity: 1, y: 0 }}
                className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent"
              >
                <p className="text-sm text-muted-foreground">Cliquer pour voir en plein écran</p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
