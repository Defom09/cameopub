import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { ArrowRight } from 'lucide-react'

const footerLinks = {
  Services: [
    { label: 'Publicité mobile LED', href: '#services' },
    { label: 'Création de contenu', href: '#services' },
    { label: 'Campagnes événementielles', href: '#services' },
    { label: 'Rapports analytics', href: '#services' },
  ],
  Entreprise: [
    { label: 'À propos', href: '#why' },
    { label: 'Nos réalisations', href: '#portfolio' },
    { label: 'Témoignages', href: '#testimonials' },
    { label: 'FAQ', href: '#faq' },
  ],
  Contact: [
    { label: '+212 6 00 00 00 00', href: 'tel:+212600000000' },
    { label: 'contact@cameopub.ma', href: 'mailto:contact@cameopub.ma' },
    { label: 'WhatsApp', href: 'https://wa.me/212600000000' },
    { label: 'Casablanca, Maroc', href: '#contact' },
  ],
}

const socials = [
  { label: 'IG', href: '#', title: 'Instagram' },
  { label: 'FB', href: '#', title: 'Facebook' },
  { label: 'IN', href: '#', title: 'LinkedIn' },
  { label: 'YT', href: '#', title: 'YouTube' },
]

export default function Footer() {
  const ref = useScrollAnimation('fadeUp')

  return (
    <footer className="bg-dark pt-20 pb-8 relative overflow-hidden">
      <div className="blob w-80 h-80 bg-primary/10 -top-20 -right-20" />

      <div ref={ref} className="container-main px-6 relative">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-1.5 mb-4">
              <span className="text-2xl font-extrabold text-primary" style={{ fontFamily: 'var(--font-title)' }}>
                CAMEO
              </span>
              <span className="text-2xl font-extrabold text-white" style={{ fontFamily: 'var(--font-title)' }}>
                PUB
              </span>
            </div>
            <p className="text-white/50 leading-relaxed mb-6 max-w-sm">
              La référence de la publicité mobile LED au Maroc. Touchez des milliers de personnes chaque jour.
            </p>

            {/* Newsletter */}
            <div className="flex gap-2 max-w-sm">
              <input
                type="email"
                placeholder="Votre email"
                className="flex-1 px-4 py-3 rounded-full bg-white/5 border border-white/10 text-white text-sm outline-none focus:border-primary transition-colors placeholder:text-white/30"
              />
              <button
                data-cursor-hover
                className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary-hover transition-colors flex-shrink-0"
                aria-label="S'inscrire"
              >
                <ArrowRight size={18} className="text-white" />
              </button>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider" style={{ fontFamily: 'var(--font-title)' }}>
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/50 text-sm hover:text-primary transition-colors"
                      data-cursor-hover
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {new Date().getFullYear()} CameoPub. Tous droits réservés.
          </p>

          <div className="flex items-center gap-4">
            {socials.map((s) => (
              <a
                key={s.title}
                href={s.href}
                aria-label={s.title}
                title={s.title}
                data-cursor-hover
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-primary hover:bg-white/10 transition-all text-xs font-bold"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
