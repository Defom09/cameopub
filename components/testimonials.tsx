'use client'

import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import useEmblaCarousel from 'embla-carousel-react'
import { useState, useEffect } from 'react'

const testimonials = [
  {
    quote: 'CameoPub a transformé la visibilité de notre marque. Les écrans LED sont magnifiques et le ciblage très précis.',
    author: 'Hassan Bennani',
    company: 'Luxe Retail Mode',
    rating: 5,
  },
  {
    quote: 'Les résultats ont dépassé nos attentes. Nous avons observé une augmentation de 340% du trafic lors de la première campagne.',
    author: 'Fatima Kharroubi',
    company: 'Chaîne de Centres Commerciaux',
    rating: 5,
  },
  {
    quote: 'Équipe professionnelle, exécution incroyable. CameoPub est le standard de l\'industrie pour la publicité mobile au Maroc.',
    author: 'Ahmed Smirani',
    company: 'Startup Technologie',
    rating: 5,
  },
  {
    quote: 'Le tableau de bord analytique nous donne de vrais insights. Chaque campagne est mesurable et optimisable.',
    author: 'Leila Madouni',
    company: 'Plateforme E-Commerce',
    rating: 5,
  },
]

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: 'center' })
  const [canScrollPrev, setCanScrollPrev] = useState(false)
  const [canScrollNext, setCanScrollNext] = useState(false)

  const scrollPrev = () => emblaApi?.scrollPrev()
  const scrollNext = () => emblaApi?.scrollNext()

  const onSelect = () => {
    setCanScrollPrev(emblaApi?.canScrollPrev() ?? false)
    setCanScrollNext(emblaApi?.canScrollNext() ?? false)
  }

  useEffect(() => {
    if (!emblaApi) return
    onSelect()
    emblaApi.on('select', onSelect)
  }, [emblaApi])

  return (
    <section className="px-4">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-6"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold mb-4">
            De Confiance des <span className="text-primary">Marques Leaders</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Découvrez ce que nos clients disent de leur expérience avec CameoPub.
          </p>
        </motion.div>

        {/* Carousel */}
        <div className="relative">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex gap-6">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_calc(33.333%-1rem)]"
                >
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="h-full p-8 rounded-xl border border-white/10 bg-gradient-to-br from-white/5 to-white/0 hover:border-primary/30 transition-all duration-300"
                  >
                    {/* Stars */}
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, i) => (
                        <Star key={i} size={16} className="fill-primary text-primary" />
                      ))}
                    </div>

                    {/* Quote */}
                    <p className="text-lg text-foreground mb-6 leading-relaxed">
                      &quot;{testimonial.quote}&quot;
                    </p>

                    {/* Author */}
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.author}</p>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </motion.div>
                </div>
              ))}
            </div>
          </div>

          {/* Navigation Buttons */}
          <div className="flex gap-4 mt-8 justify-center">
            <button
              onClick={scrollPrev}
              disabled={!canScrollPrev}
              className="p-2 rounded-lg border border-white/20 hover:border-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:bg-primary/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={scrollNext}
              disabled={!canScrollNext}
              className="p-2 rounded-lg border border-white/20 hover:border-primary/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:bg-primary/10"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
