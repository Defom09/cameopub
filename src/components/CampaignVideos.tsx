import { useScrollAnimation, useStaggerAnimation } from '../hooks/useScrollAnimation'
import { Play } from 'lucide-react'

const videos = [
  {
    title: 'Campagne Medina — Casablanca',
    thumb: 'https://images.unsplash.com/photo-1569336410461-cc566c5e0c1c?w=600&q=80',
    duration: '2:34',
  },
  {
    title: 'Centre Commercial — Rabat',
    thumb: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&q=80',
    duration: '1:45',
  },
  {
    title: 'Événement Nocturne — Marrakech',
    thumb: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=600&q=80',
    duration: '3:12',
  },
]

export default function CampaignVideos() {
  const titleRef = useScrollAnimation('fadeUp')
  const gridRef = useStaggerAnimation('.video-card', 'fadeUp', 0.15)

  return (
    <section id="videos" className="section-padding bg-dark relative overflow-hidden">
      <div className="blob w-80 h-80 bg-primary/10 bottom-0 right-0" />

      <div className="container-main relative">
        <div ref={titleRef} className="text-center mb-16">
          <h2
            className="text-3xl md:text-5xl font-extrabold text-white mb-4"
            style={{ fontFamily: 'var(--font-title)' }}
          >
            Vidéos des <span className="text-accent">campagnes</span>
          </h2>
          <p className="text-white/50 text-lg">Nos camions en action</p>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-6">
          {videos.map((v) => (
            <div
              key={v.title}
              className="video-card group relative rounded-3xl overflow-hidden cursor-pointer"
              data-cursor-hover
            >
              <div className="aspect-video">
                <img
                  src={v.thumb}
                  alt={v.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center group-hover:scale-110 transition-transform shadow-[0_8px_30px_rgba(229,9,47,0.4)]">
                  <Play size={28} className="text-white ml-1" fill="white" />
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/80 to-transparent">
                <h3 className="text-white font-bold" style={{ fontFamily: 'var(--font-title)' }}>
                  {v.title}
                </h3>
                <span className="text-white/50 text-sm font-numbers">{v.duration}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
