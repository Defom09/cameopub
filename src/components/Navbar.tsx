import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const navLinks = [
  { label: 'Accueil', href: '#hero' },
  { label: 'Services', href: '#services' },
  { label: 'Réalisations', href: '#portfolio' },
  { label: 'Témoignages', href: '#testimonials' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'glass shadow-[0_4px_30px_rgba(0,0,0,0.08)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container-main flex items-center justify-between px-6">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-1.5 z-50" data-cursor-hover>
          <span
            className={`text-xl font-extrabold tracking-tight transition-colors ${
              scrolled ? 'text-primary' : 'text-primary'
            }`}
            style={{ fontFamily: 'var(--font-title)' }}
          >
            CAMEO
          </span>
          <span
            className={`text-xl font-extrabold tracking-tight transition-colors ${
              scrolled ? 'text-secondary' : 'text-white'
            }`}
            style={{ fontFamily: 'var(--font-title)' }}
          >
            PUB
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              data-cursor-hover
              className={`text-sm font-medium transition-colors hover:text-primary ${
                scrolled ? 'text-secondary/70' : 'text-white/80'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href="#contact"
          data-cursor-hover
          className="hidden lg:inline-flex btn-primary text-sm !py-2.5 !px-6"
        >
          Demander un devis
        </a>

        {/* Mobile toggle */}
        <button
          className="lg:hidden z-50 flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? 'rotate-45 translate-y-2 bg-secondary' : scrolled ? 'bg-secondary' : 'bg-white'
            }`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? 'opacity-0' : scrolled ? 'bg-secondary' : 'bg-white'
            }`}
          />
          <span
            className={`block w-6 h-0.5 transition-all ${
              menuOpen ? '-rotate-45 -translate-y-2 bg-secondary' : scrolled ? 'bg-secondary' : 'bg-white'
            }`}
          />
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="lg:hidden fixed inset-0 bg-white z-40 flex flex-col items-center justify-center gap-8"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-bold text-secondary hover:text-primary transition-colors"
              style={{ fontFamily: 'var(--font-title)' }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="btn-primary mt-4"
          >
            Demander un devis
          </a>
        </motion.div>
      )}
    </motion.header>
  )
}
