import { useEffect, useState } from 'react'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [ring, setRing] = useState({ x: 0, y: 0 })
  const [hovering, setHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const isTouch = window.matchMedia('(pointer: coarse)').matches
    if (isTouch) return

    document.body.classList.add('has-custom-cursor')
    setVisible(true)

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
      setTimeout(() => setRing({ x: e.clientX, y: e.clientY }), 80)
    }

    const over = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (
        target.closest('a, button, [data-cursor-hover], input, textarea, select')
      ) {
        setHovering(true)
      }
    }

    const out = () => setHovering(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', over)
    document.addEventListener('mouseout', out)

    return () => {
      document.body.classList.remove('has-custom-cursor')
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', over)
      document.removeEventListener('mouseout', out)
    }
  }, [])

  if (!visible) return null

  return (
    <div className={hovering ? 'cursor-hover' : ''}>
      <div
        className="cursor-dot"
        style={{ left: pos.x, top: pos.y }}
      />
      <div
        className="cursor-ring"
        style={{ left: ring.x, top: ring.y }}
      />
    </div>
  )
}
