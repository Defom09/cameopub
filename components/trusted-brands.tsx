'use client'

import { motion } from 'framer-motion'

const brands = [
  'LuxeModa',
  'TechVision',
  'RealEstate+',
  'AutoDrive',
  'FoodBliss',
  'RetailHub',
]

export function TrustedBrands() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  }

  return (
    <section className="px-4 py-6 md:py-8 border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          className="text-center text-sm font-semibold text-muted-foreground mb-8 uppercase tracking-wider"
        >
          De Confiance des Marques Leaders
        </motion.p>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
        >
          {brands.map((brand, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              className="p-4 rounded-lg border border-white/10 flex items-center justify-center hover:border-primary/30 transition-all duration-300 cursor-pointer group"
            >
              <span className="text-sm font-semibold text-muted-foreground group-hover:text-foreground transition-colors">
                {brand}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
