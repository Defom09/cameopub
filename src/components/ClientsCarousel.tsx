import { useScrollAnimation } from '../hooks/useScrollAnimation'

const clients = [
  'Marjane', 'Inwi', 'OCP', 'Attijari Wafa', 'Renault', 'Samsung',
  'BMCE', 'Label\'Vie', 'Cosumar', 'Maroc Telecom', 'Dacia', 'Peugeot',
  'Marjane', 'Inwi', 'OCP', 'Attijari Wafa', 'Renault', 'Samsung',
  'BMCE', 'Label\'Vie', 'Cosumar', 'Maroc Telecom', 'Dacia', 'Peugeot',
]

export default function ClientsCarousel() {
  const titleRef = useScrollAnimation('fadeUp')

  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container-main px-6">
        <div ref={titleRef} className="text-center mb-12">
          <p className="text-secondary/50 text-sm uppercase tracking-widest mb-2">Nos clients</p>
          <h2
            className="text-2xl md:text-3xl font-extrabold text-secondary"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Plus de <span className="text-accent font-numbers">120</span> entreprises
            <br className="hidden sm:block" /> nous font confiance.
          </h2>
        </div>
      </div>

      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />

        <div className="marquee-track">
          {clients.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-center px-10 py-6"
            >
              <span
                className="text-xl md:text-2xl font-bold text-secondary/15 hover:text-secondary/70 transition-all duration-500 cursor-default whitespace-nowrap grayscale hover:grayscale-0 hover:scale-110"
                style={{ fontFamily: 'var(--font-title)' }}
              >
                {name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
