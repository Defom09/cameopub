'use client'

import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { useQuoteModal } from './quote-modal-provider'

const plans = [
  {
    name: 'Démarrage',
    description: 'Parfait pour les petites marques testant les eaux',
    features: ['1-2 Véhicules', 'Couverture Zone Unique', 'Campagne 30 Jours', 'Analyses de Base', 'Support Email'],
    highlighted: false,
  },
  {
    name: 'Affaires',
    description: 'Le choix le plus populaire pour les entreprises en croissance',
    features: ['5-10 Véhicules', 'Couverture Multi-Zone', 'Campagne 60 Jours', 'Analyses Avancées', 'Support Prioritaire', 'Design Personnalisé'],
    highlighted: true,
  },
  {
    name: 'Premium',
    description: 'Pour les marques premium exigeant la visibilité maximale',
    features: ['20+ Véhicules', 'Couverture Réseau Complet', 'Campagne 90+ Jours', 'Analyses Temps Réel', 'Support Dédié 24/7', 'Gestion Contenu Personnalisée', 'Accès API'],
    highlighted: false,
  },
]

export function Pricing() {
  const { openQuoteModal } = useQuoteModal()

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-10"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Forfaits de <span className="text-primary">Campagne</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-2">
            Tarification flexible adaptée aux campagnes de toute envergure.
          </p>
        </motion.div>

        {/* Pricing Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className={`relative p-8 rounded-2xl border transition-all duration-300 ${
                plan.highlighted
                  ? 'border-primary bg-gradient-to-br from-primary/10 to-primary/5 ring-1 ring-primary/30 scale-105 md:scale-105'
                  : 'border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30'
              }`}
            >
              {/* Most Popular Badge */}
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="px-4 py-1 bg-primary text-foreground text-xs font-bold rounded-full">
                    LE PLUS POPULAIRE
                  </span>
                </div>
              )}

              <h3 className="text-2xl font-heading font-bold text-foreground mb-2">
                {plan.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-6">{plan.description}</p>

              {/* Features List */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check size={20} className="text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-foreground">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                  plan.highlighted
                    ? 'bg-primary text-foreground hover:bg-primary/90 shadow-lg shadow-primary/50'
                    : 'border border-white/20 text-foreground hover:bg-white/5 hover:border-primary/50'
                }`}
              >
                Commencer
              </motion.button>
            </motion.div>
          ))}
        </motion.div>

        {/* Custom Quote CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true, margin: '-100px' }}
          className="mt-10 text-center"
        >
          <p className="text-muted-foreground mb-4">
            Besoin d&apos;un forfait personnalisé ? Nous créons des solutions sur mesure pour toute envergure de campagne.
          </p>
          <button
            type="button"
            onClick={openQuoteModal}
            className="px-8 py-2 border border-primary text-primary font-semibold rounded-lg hover:bg-primary/10 transition-all duration-300"
          >
            Demander un Devis Personnalisé
          </button>
        </motion.div>
      </div>
    </section>
  )
}
