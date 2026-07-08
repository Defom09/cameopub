'use client'

import { motion } from 'framer-motion'
import { Globe, Mail, Send, Zap } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const footerLinks = {
    Services: ['Campagnes LED', 'Ciblage Géographique', 'Analyses', 'Design Créatif'],
    Entreprise: ['À Propos', 'Carrières', 'Blog', 'Presse'],
    Légal: ['Politique de Confidentialité', 'Conditions d\'Utilisation', 'Politique Cookies'],
  }

  const socialLinks = [
    { icon: Globe, label: 'Site Web', href: '#' },
    { icon: Mail, label: 'Email', href: '#' },
    { icon: Send, label: 'Contact', href: '#' },
    { icon: Zap, label: 'LinkedIn', href: '#' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  }

  return (
    <footer className="border-t border-white/10 bg-black/20">
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-10">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12"
        >
          {/* Brand */}
          <motion.div variants={itemVariants}>
            <div className="text-2xl font-heading font-bold mb-4">
              <span className="text-foreground">Cameo</span>
              <span className="text-primary">Pub</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Agence leader de publicité LED mobile au Maroc, transformant la visibilité des marques grâce à des campagnes dynamiques.
            </p>
            <div className="flex gap-3 mt-6">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    className="p-2 rounded-lg border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon size={18} className="text-muted-foreground hover:text-primary" />
                  </a>
                )
              })}
            </div>
          </motion.div>

          {/* Link Sections */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <motion.div key={title} variants={itemVariants}>
              <h4 className="font-semibold text-foreground mb-4">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mt-8">
          {/* Bottom Section */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground"
          >
            <p>© {currentYear} CameoPub. Tous droits réservés.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-foreground transition-colors">Confidentialité</a>
              <a href="#" className="hover:text-foreground transition-colors">Conditions</a>
              <a href="#" className="hover:text-foreground transition-colors">Plan du site</a>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
