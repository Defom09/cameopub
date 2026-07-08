import { useState, FormEvent } from 'react'
import { Phone, Mail, MessageCircle, Clock, MapPin } from 'lucide-react'
import { useScrollAnimation } from '../hooks/useScrollAnimation'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const leftRef = useScrollAnimation('slideLeft')
  const rightRef = useScrollAnimation('slideRight', 0.2)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="blob w-96 h-96 bg-primary/5 top-0 right-0" />

      <div className="container-main relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left */}
          <div ref={leftRef}>
            <h2
              className="text-3xl md:text-5xl font-extrabold text-secondary mb-6"
              style={{ fontFamily: 'var(--font-title)' }}
            >
              Parlons de votre{' '}
              <span className="text-primary">prochaine campagne</span>
            </h2>
            <p className="text-secondary/60 text-lg mb-10 leading-relaxed">
              Prêt à propulser votre marque au cœur de la ville ? Contactez-nous
              et recevez un devis personnalisé en moins de 10 minutes.
            </p>

            <div className="space-y-5 mb-10">
              <a href="tel:+212600000000" className="flex items-center gap-4 group" data-cursor-hover>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-secondary/50">Téléphone</div>
                  <div className="font-semibold text-secondary">+212 6 00 00 00 00</div>
                </div>
              </a>

              <a href="mailto:contact@cameopub.ma" className="flex items-center gap-4 group" data-cursor-hover>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-secondary/50">Email</div>
                  <div className="font-semibold text-secondary">contact@cameopub.ma</div>
                </div>
              </a>

              <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 group" data-cursor-hover>
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <MessageCircle size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-secondary/50">WhatsApp</div>
                  <div className="font-semibold text-secondary">Réponse instantanée</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <Clock size={20} className="text-primary" />
                </div>
                <div>
                  <div className="text-sm text-secondary/50">Horaires</div>
                  <div className="font-semibold text-secondary">Lun — Sam, 9h — 19h</div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a href="https://wa.me/212600000000" target="_blank" rel="noopener noreferrer" data-cursor-hover className="btn-primary text-center">
                WhatsApp
              </a>
              <a href="mailto:contact@cameopub.ma" data-cursor-hover className="btn-outline-dark text-center">
                Envoyer un email
              </a>
            </div>
          </div>

          {/* Right — Glass form */}
          <div ref={rightRef}>
            <div className="glass-dark rounded-3xl p-8 md:p-10">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="text-5xl mb-4">✓</div>
                  <h3 className="text-2xl font-bold text-white mb-2" style={{ fontFamily: 'var(--font-title)' }}>
                    Message envoyé !
                  </h3>
                  <p className="text-white/60">Nous vous répondrons en moins de 10 minutes.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h3 className="text-xl font-bold text-white mb-6" style={{ fontFamily: 'var(--font-title)' }}>
                    Demander un devis gratuit
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-x-4">
                    <div className="form-group">
                      <input type="text" className="form-input" placeholder=" " required id="name" />
                      <label htmlFor="name" className="form-label">Nom complet</label>
                    </div>
                    <div className="form-group">
                      <input type="tel" className="form-input" placeholder=" " required id="phone" />
                      <label htmlFor="phone" className="form-label">Téléphone</label>
                    </div>
                  </div>

                  <div className="form-group">
                    <input type="email" className="form-input" placeholder=" " required id="email" />
                    <label htmlFor="email" className="form-label">Email</label>
                  </div>

                  <div className="form-group">
                    <select className="form-input" required id="package" defaultValue="">
                      <option value="" disabled hidden></option>
                      <option value="starter">Starter — 1 jour</option>
                      <option value="business">Business — 3 jours</option>
                      <option value="premium">Premium — 7 jours</option>
                      <option value="custom">Sur mesure</option>
                    </select>
                    <label htmlFor="package" className="form-label">Formule souhaitée</label>
                  </div>

                  <div className="form-group">
                    <textarea className="form-input min-h-[120px] resize-none" placeholder=" " id="message" rows={4} />
                    <label htmlFor="message" className="form-label">Votre message</label>
                  </div>

                  <button type="submit" data-cursor-hover className="btn-primary w-full !py-4">
                    Envoyer ma demande
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Map below */}
        <div className="mt-16 rounded-3xl overflow-hidden h-64 md:h-80 relative">
          <div
            className="absolute inset-0 bg-dark"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=80")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(100%) brightness(0.25)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="glass-dark rounded-2xl px-6 py-4 flex items-center gap-3">
              <MapPin className="text-primary" size={24} />
              <div>
                <div className="text-white font-bold" style={{ fontFamily: 'var(--font-title)' }}>Casablanca, Maroc</div>
                <div className="text-white/50 text-sm">Siège social</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
