import { useEffect, useRef, useState } from 'react'

export default function AboutTyping({ text }: { text: string }) {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const [visible, setVisible] = useState<number | null>(null)

  useEffect(() => {
    const element = paragraph.current
    if (!element || !('IntersectionObserver' in window)) return

    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    let frame = 0
    let started = false

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started || preference.matches) return
      started = true
      observer.disconnect()
      setVisible(0)

      const start = performance.now()
      const tick = (now: number) => {
        const next = Math.floor((now - start) / 24)
        setVisible(next < text.length ? next : null)
        if (next < text.length) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.35 })

    const updateMotion = () => {
      if (preference.matches) {
        observer.disconnect()
        cancelAnimationFrame(frame)
        setVisible(null)
      } else if (!started) {
        observer.observe(element)
      }
    }

    updateMotion()
    preference.addEventListener('change', updateMotion)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', updateMotion)
    }
  }, [text])

  return (
    <p className="about-typing" ref={paragraph}>
      <span className={visible === null ? undefined : 'about-typing-reserve'}>{text}</span>
      {visible !== null && (
        <span className="about-typing-current" aria-hidden="true">
          {text.slice(0, visible)}<i className="about-typing-caret" />
        </span>
      )}
    </p>
  )
}
