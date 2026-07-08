'use client'

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

const faqs = [
  {
    question: 'Comment fonctionne la publicité LED?',
    answer: 'Notre flotte de véhicules mobiles équipés d\'écrans LED haute luminosité traverse les zones et quartiers ciblés, présentant votre contenu à des milliers de clients potentiels chaque jour.',
  },
  {
    question: 'Puis-je mettre à jour le contenu de ma campagne en temps réel?',
    answer: 'Oui! Notre plateforme vous permet de pousser les mises à jour vers tous les écrans LED instantanément. Changez votre message, promotions ou actifs créatifs à la volée sans aucun temps d\'arrêt.',
  },
  {
    question: 'Comment les campagnes sont-elles suivies et mesurées?',
    answer: 'Chaque campagne reçoit des analyses détaillées incluant les impressions, la démographie du public, la couverture d\'itinéraire et les métriques d\'engagement via notre tableau de bord complet.',
  },
  {
    question: 'Quelle est la durée minimale d\'une campagne?',
    answer: 'Nous offrons des options flexibles des promotions ponctuelles aux campagnes de marque sur plusieurs mois. Les tarifs et la couverture s\'adaptent à vos besoins spécifiques et à votre audience cible.',
  },
  {
    question: 'Fournissez-vous des services de design créatif?',
    answer: 'Absolument. Notre équipe créative interne peut concevoir du contenu LED convaincant, ou nous pouvons travailler avec votre agence pour concrétiser votre vision.',
  },
  {
    question: 'Combien de temps à l\'avance dois-je réserver?',
    answer: 'Nous recommandons 2-3 semaines pour une planification optimale de la couverture des zones, mais nous pouvons accommoder les demandes urgentes selon la disponibilité de la flotte.',
  },
]

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="px-4 pb-14 md:pb-20">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Questions <span className="text-primary">Fréquemment Posées</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Tout ce que vous devez savoir sur nos services de publicité LED mobile.
          </p>
        </motion.div>

        {/* FAQ Items */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              viewport={{ once: true, margin: '-50px' }}
              className={`border border-white/10 rounded-lg overflow-hidden hover:border-primary/30 transition-all duration-300 ${
                index === faqs.length - 1 ? 'mb-2' : ''
              }`}
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-white/5 transition-colors"
              >
                <span className="text-lg font-semibold text-foreground text-left">{faq.question}</span>
                <motion.div
                  animate={{ rotate: openIndex === index ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-shrink-0 ml-4"
                >
                  <ChevronDown size={24} className="text-primary" />
                </motion.div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pt-4 pb-5 bg-white/2 border-t border-white/5 text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
