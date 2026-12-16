import { useEffect, useRef } from 'react'

export function Reveal({ children, index = 0 }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!window.IntersectionObserver || el.getBoundingClientRect().top < innerHeight) return
    el.classList.add('waiting')
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        el.classList.remove('waiting')
        observer.disconnect()
      }
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      el.classList.remove('waiting')
    }
  }, [])
  return <div ref={ref} className="ss-reveal" style={{ '--delay': Math.min(index, 4) * 50 + 'ms' }}>{children}</div>
}

export function Counter({ value, reduced }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    const from = Number(el.textContent)
    const start = performance.now()
    let frame
    function tick(now) {
      const t = reduced ? 1 : Math.min(1, Math.max(0, now - start) / 400)
      el.textContent = Math.round(from + (value - from) * t)
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    tick(start)
    return () => cancelAnimationFrame(frame)
  }, [value, reduced])
  return <span className="ss-number"><span ref={ref} aria-hidden="true" /><span className="visually-hidden">{value}</span></span>
}
