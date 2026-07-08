import { useEffect, useRef, useState } from 'react'

interface UseCounterOptions {
  end: number
  duration?: number
  suffix?: string
  prefix?: string
  decimals?: number
  startOnView?: boolean
}

export function useCounter({
  end,
  duration = 2000,
  suffix = '',
  prefix = '',
  decimals = 0,
  startOnView = true,
}: UseCounterOptions) {
  const [count, setCount] = useState(0)
  const [started, setStarted] = useState(!startOnView)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!startOnView) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStarted(true)
          observer.disconnect()
        }
      },
      { threshold: 0.3 }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [startOnView])

  useEffect(() => {
    if (!started) return

    let startTime: number | null = null
    let frame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(eased * end)

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [started, end, duration])

  const formatted = `${prefix}${decimals > 0 ? count.toFixed(decimals) : Math.floor(count).toLocaleString('fr-FR')}${suffix}`

  return { ref, formatted, count }
}
