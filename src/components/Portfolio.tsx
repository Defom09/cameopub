import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Play } from 'lucide-react'
import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'

const projects = [
  {
    id: 1,
    title: 'Lancement Marjane',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-72',
  },
  {
    id: 2,
    title: 'Campagne Inwi 5G',
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-96',
  },
  {
    id: 3,
    title: 'Ouverture Restaurant',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-64',
  },
  {
    id: 4,
    title: 'Festival Mawazine',
    image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-80',
  },
  {
    id: 5,
    title: 'Promo Automobile',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-72',
  },
  {
    id: 6,
    title: 'Black Friday',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80',
    video: 'https://videos.pexels.com/video-files/3129671/3129671-sd_640_360_25fps.mp4',
    height: 'h-88',
  },
]

function ProjectCard({ project, onClick }: { project: typeof projects[0]; onClick: () => void }) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="masonry-item"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      data-cursor-hover
    >
      <div className={`relative rounded-3xl overflow-hidden ${project.height} cursor-pointer group`}>
        {hovered ? (
          <video
            src={project.video}
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          />
        ) : (
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-8">
          <span className="text-white font-bold text-lg flex items-center gap-2" style={{ fontFamily: 'var(--font-title)' }}>
            <Play size={20} />
            Voir le projet
          </span>
        </div>
      </div>
    </div>
  )
}

export default function Portfolio() {
  const [lightbox, setLightbox] = useState<number | null>(null)
  const titleRef = useScrollAnimation('fadeUp')
  const gridRef = useStaggerAnimation('.masonry-item', 'fadeUp', 0.1)

  return (
    <section id="portfolio" className="section-padding bg-white">
      <div className="container-main">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-secondary mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Nos <span className="text-primary">réalisations</span>
          </h2>
          <p className="text-secondary/60 text-lg">Des campagnes qui ont marqué les esprits</p>
        </div>

        <div ref={gridRef} className="masonry-grid">
          {projects.map((p, i) => (
            <ProjectCard key={p.id} project={p} onClick={() => setLightbox(i)} />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/90 flex items-center justify-center p-6"
            onClick={() => setLightbox(null)}
          >
            <button
              className="absolute top-6 right-6 text-white/60 hover:text-white z-10"
              onClick={() => setLightbox(null)}
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={projects[lightbox].image}
                alt={projects[lightbox].title}
                className="w-full rounded-3xl"
              />
              <h3 className="text-white text-2xl font-bold mt-4 text-center" style={{ fontFamily: 'var(--font-title)' }}>
                {projects[lightbox].title}
              </h3>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
