import { useScrollAnimation } from '../hooks/useScrollAnimation'

const clients = [
  'Marjane', 'Inwi', 'OCP', 'Attijari', 'Renault', 'Samsung',
  'Marjane', 'Inwi', 'OCP', 'Attijari', 'Renault', 'Samsung',
]

export default function TrustedBy() {
  const labelRef = useScrollAnimation('fadeUp')

  return (
    <section className="py-16 bg-white border-b border-black/5 overflow-hidden">
      <div className="container-main px-6 mb-8">
        <p
          ref={labelRef}
          className="text-center text-secondary/50 text-sm uppercase tracking-widest font-medium"
        >
          Ils nous font confiance
        </p>
      </div>

      <div className="relative">
        <div className="marquee-track">
          {clients.map((name, i) => (
            <div
              key={`${name}-${i}`}
              className="flex items-center justify-center px-12 py-4"
            >
              <span
                className="text-2xl font-bold text-secondary/20 hover:text-secondary/60 transition-colors duration-500 cursor-default whitespace-nowrap grayscale hover:grayscale-0"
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
