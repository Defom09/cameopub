import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X } from 'lucide-react'

export default function FloatingBooking() {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 glass rounded-2xl p-5 shadow-[0_10px_40px_rgba(0,0,0,0.15)] w-72"
          >
            <button
              onClick={() => setExpanded(false)}
              className="absolute top-3 right-3 text-secondary/40 hover:text-secondary"
              aria-label="Fermer"
            >
              <X size={18} />
            </button>
            <p className="font-bold text-secondary mb-1" style={{ fontFamily: 'var(--font-title)' }}>
              Besoin d'un devis ?
            </p>
            <p className="text-sm text-secondary/60 mb-4">
              Réponse en moins de 10 min
            </p>
            <a
              href="https://wa.me/212600000000"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor-hover
              className="flex items-center gap-2 btn-primary w-full justify-center !py-3 text-sm"
            >
              <MessageCircle size={18} />
              WhatsApp
            </a>
            <a
              href="#contact"
              data-cursor-hover
              onClick={() => setExpanded(false)}
              className="flex items-center justify-center mt-2 text-sm text-primary font-semibold hover:underline"
            >
              Ou remplir le formulaire
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        data-cursor-hover
        onClick={() => setExpanded(!expanded)}
        onMouseEnter={() => setExpanded(true)}
        className="flex items-center gap-3 bg-secondary text-white rounded-full pl-5 pr-6 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.25)] hover:shadow-[0_15px_50px_rgba(229,9,47,0.3)] transition-all duration-300 hover:scale-105 group"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.98 }}
      >
        <span className="text-xl">💬</span>
        <div className="text-left hidden sm:block">
          <div className="text-sm font-bold whitespace-nowrap" style={{ fontFamily: 'var(--font-title)' }}>
            Besoin d'un devis ?
          </div>
          <div className="text-xs text-white/60 whitespace-nowrap">
            Réponse en moins de 10 min
          </div>
        </div>
      </motion.button>
    </div>
  )
}
