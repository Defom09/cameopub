import { motion } from 'framer-motion'
import { useCounter } from '../hooks/useCounter'

const stats = [
  { end: 1200000, display: (n: number) => `+${Math.floor(n).toLocaleString('fr-FR')}`, label: 'Impressions/mois' },
  { end: 98, display: (n: number) => `${Math.floor(n)}%`, label: 'Visibilité' },
  { end: 100, display: (n: number) => `${Math.floor(n)}%`, label: 'Mobile' },
  { end: 7, display: (n: number) => `${Math.floor(n)}j/7`, label: 'Disponible' },
]

function StatItem({ end, display, label }: typeof stats[0]) {
  const { ref, count } = useCounter({ end, duration: 2500 })

  return (
    <div ref={ref} className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-white mb-1 font-numbers">
        {display(count)}
      </div>
      <div className="text-white/60 text-sm">{label}</div>
    </div>
  )
}

export default function Hero() {
  return (
    <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
        poster="https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1920&q=80"
      >
        <source
          src="https://videos.pexels.com/video-files/3129671/3129671-uhd_2560_1440_25fps.mp4"
          type="video/mp4"
        />
      </video>

      <div className="absolute inset-0 bg-black/45" />

      <div className="blob w-96 h-96 bg-primary/30 -top-20 -right-20" />
      <div className="blob w-64 h-64 bg-accent/20 bottom-20 -left-20" />

      <div className="relative z-10 container-main px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.1] mb-6 max-w-4xl mx-auto"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Votre publicité,
            <br />
            <span className="text-primary">au cœur de la ville.</span>
          </h1>

          <p className="text-lg md:text-xl text-white/75 max-w-2xl mx-auto mb-10 leading-relaxed">
            Touchez des milliers de personnes chaque jour grâce à nos camions LED mobiles.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <a href="#contact" data-cursor-hover className="btn-primary text-base">
              Demander un devis
            </a>
            <a href="#portfolio" data-cursor-hover className="btn-outline text-base">
              Voir nos réalisations
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-3xl mx-auto pt-8 border-t border-white/10"
        >
          {stats.map((stat) => (
            <StatItem key={stat.label} {...stat} />
          ))}
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
      >
        <div className="w-6 h-10 rounded-full border-2 border-white/30 flex items-start justify-center p-1.5">
          <div className="w-1 h-2 bg-white/60 rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
