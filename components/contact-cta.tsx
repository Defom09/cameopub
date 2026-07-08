'use client'

import { motion } from 'framer-motion'
import { Mail, Phone, MapPin } from 'lucide-react'

export function ContactCTA() {
  const contactInfo = [
    {
      icon: Phone,
      label: 'Téléphone',
      value: '+212 (0)XXX XX XX XX',
    },
    {
      icon: Mail,
      label: 'Email',
      value: 'hello@cameoPub.ma',
    },
    {
      icon: MapPin,
      label: 'Bureau',
      value: 'Casablanca, Maroc',
    },
  ]

  return (
    <section id="contact" className="px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Main CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            Prêt à Élever Votre <span className="text-primary">Visibilité</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
            Créons une campagne qui attire l&apos;attention et génère des résultats. Contactez notre équipe dès aujourd&apos;hui.
          </p>
        </motion.div>

        {/* Contact Info Cards */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8"
        >
          {contactInfo.map((info, index) => {
            const Icon = info.icon
            return (
              <motion.div
                key={index}
                whileHover={{ y: -4 }}
                className="p-6 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30 transition-all duration-300 text-center"
              >
                <div className="p-3 w-fit rounded-lg bg-primary/10 mx-auto mb-4">
                  <Icon size={28} className="text-primary" />
                </div>
                <p className="text-sm text-muted-foreground mb-2">{info.label}</p>
                <p className="font-semibold text-foreground">{info.value}</p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true, margin: '-100px' }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button className="px-8 py-3 bg-primary text-foreground font-semibold rounded-lg hover:bg-primary/90 transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 active:scale-95">
            Planifier une Démo
          </button>
          <button className="px-8 py-3 border border-white/20 text-foreground font-semibold rounded-lg hover:bg-white/5 transition-all duration-300 hover:border-white/40">
            Demander des Informations
          </button>
        </motion.div>
      </div>
    </section>
  )
}
