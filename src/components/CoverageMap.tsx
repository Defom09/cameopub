import { useScrollAnimation } from '../hooks/useScrollAnimation'
import { MapPin, Truck } from 'lucide-react'

const zones = [
  { name: 'Casablanca', x: '45%', y: '55%', active: true },
  { name: 'Rabat', x: '42%', y: '35%', active: true },
  { name: 'Marrakech', x: '38%', y: '75%', active: true },
  { name: 'Fès', x: '52%', y: '40%', active: false },
  { name: 'Tanger', x: '35%', y: '20%', active: false },
]

export default function CoverageMap() {
  const titleRef = useScrollAnimation('fadeUp')
  const mapRef = useScrollAnimation('scaleIn', 0.2)

  return (
    <section id="coverage" className="section-padding bg-premium relative overflow-hidden">
      <div className="container-main">
        <div ref={titleRef} className="text-center mb-12">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Zones de <span className="text-primary">couverture</span>
          </h2>
          <p className="text-secondary/60 text-lg">Nos camions sillonnent les grandes villes du Maroc</p>
        </div>

        <div
          ref={mapRef}
          className="relative w-full rounded-3xl overflow-hidden bg-dark aspect-[16/7] shadow-[0_20px_60px_rgba(0,0,0,0.15)]"
        >
          {/* Dark map background */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url("https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1400&q=80")`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              filter: 'grayscale(100%) brightness(0.3)',
            }}
          />

          {/* Grid overlay */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(rgba(229,9,47,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(229,9,47,0.05) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />

          {/* Animated route lines */}
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path
              d="M 45 55 Q 43 45 42 35"
              fill="none"
              stroke="rgba(229,9,47,0.4)"
              strokeWidth="0.3"
              strokeDasharray="2 1"
            >
              <animate attributeName="stroke-dashoffset" from="10" to="0" dur="3s" repeatCount="indefinite" />
            </path>
            <path
              d="M 45 55 Q 41 65 38 75"
              fill="none"
              stroke="rgba(255,199,44,0.4)"
              strokeWidth="0.3"
              strokeDasharray="2 1"
            >
              <animate attributeName="stroke-dashoffset" from="10" to="0" dur="4s" repeatCount="indefinite" />
            </path>
          </svg>

          {/* Pins */}
          {zones.map((zone) => (
            <div
              key={zone.name}
              className="absolute -translate-x-1/2 -translate-y-1/2 group"
              style={{ left: zone.x, top: zone.y }}
            >
              <div className={`relative ${zone.active ? '' : 'opacity-40'}`}>
                {zone.active && (
                  <div className="absolute inset-0 w-8 h-8 -m-2 rounded-full bg-primary/30 animate-ping" />
                )}
                <MapPin
                  size={28}
                  className={zone.active ? 'text-primary' : 'text-white/40'}
                  fill={zone.active ? 'currentColor' : 'none'}
                />
              </div>
              <span className="absolute top-full left-1/2 -translate-x-1/2 mt-1 text-xs text-white/70 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                {zone.name}
              </span>
            </div>
          ))}

          {/* Animated truck */}
          <div className="absolute animate-[truck-move_8s_ease-in-out_infinite]" style={{ left: '40%', top: '50%' }}>
            <Truck size={24} className="text-accent" />
          </div>

          {/* Legend */}
          <div className="absolute bottom-6 left-6 glass-dark rounded-2xl px-5 py-3 flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <span className="text-white/70 text-xs">Actif</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-white/30" />
              <span className="text-white/70 text-xs">Bientôt</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes truck-move {
          0%, 100% { left: 40%; top: 50%; }
          25% { left: 42%; top: 35%; }
          50% { left: 45%; top: 55%; }
          75% { left: 38%; top: 75%; }
        }
      `}</style>
    </section>
  )
}
