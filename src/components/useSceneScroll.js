import { useLayoutEffect, useState } from 'react'

const clamp = value => Math.max(0, Math.min(value, 1))
const round = value => Math.round(value * 1000) / 1000

// Cache untransformed geometry. While scrolling, write only to layers with
// changing progress. The browser keeps native scrolling and sticky positioning.
export default function useSceneScroll(bar) {
  const [active, setActive] = useState('Home')
  useLayoutEffect(() => {
    const root = document.documentElement
    const main = document.querySelector('main')
    const reduced = matchMedia('(prefers-reduced-motion: reduce)')
    let panels = []
    let frame = 0
    let height = 0
    let distance = 0
    let activeId = ''
    let transition

    function paint() {
      frame = 0
      const y = window.scrollY
      const ratio = distance > 0 ? clamp(y / distance) : 0
      let id = 'home'
      bar.current.style.transform = 'scaleX(' + ratio + ')'
      for (const item of panels) {
        const { top, end, layer } = item
        if (top <= y + height * .46) id = item.name
        if (reduced.matches) continue
        const arrival = round(clamp((top - y) / height))
        const departure = round(clamp((y + height - end) / height))
        if (arrival !== item.arrival) {
          item.arrival = arrival
          layer.style.setProperty('--arrive', arrival)
        }
        if (departure !== item.departure) {
          item.departure = departure
          layer.style.setProperty('--depart', departure)
        }
      }
      if (ratio >= .999) id = 'contact'
      if (id !== activeId) {
        activeId = id
        setActive(id[0].toUpperCase() + id.slice(1))
      }
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(paint)
    }

    function measure() {
      height = window.innerHeight
      distance = Math.max(0, root.scrollHeight - height)
      panels = Array.from(main.querySelectorAll('[data-scene]'), scene => {
        const layer = scene.firstElementChild
        const top = scene.offsetTop
        const size = layer.offsetHeight
        return { name: scene.id, top, size, end: top + size, layer }
      })
      for (const { layer, size } of panels) {
        // Never pin a long list of controls under the incoming surface.
        layer.classList.toggle('long-scene', size > height + 2)
      }
      paint()
    }

    // On a direct menu jump compose two frames instead of racing past all
    // the intervening sections. Hash links, history and keyboard focus still work.
    function navigate(event) {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || reduced.matches || !document.startViewTransition) return
      const link = event.target.closest('a[href^="#"]')
      const target = link && document.getElementById(link.hash.slice(1))
      if (!target?.matches('[data-scene]') || Math.abs(target.offsetTop - scrollY) < 8) return
      event.preventDefault()
      transition?.skipTransition()
      // Stop any ongoing scroll from a native control before taking the snapshot.
      window.scrollTo({ top: window.scrollY, behavior: 'instant' })
      root.dataset.direction = target.offsetTop > scrollY ? 'down' : 'up'
      const current = document.startViewTransition(() => {
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        target.focus({ preventScroll: true })
        window.scrollTo({ top: target.offsetTop, behavior: 'instant' })
        paint()
      })
      transition = current
      current.finished.finally(() => {
        if (transition === current) {
          transition = null
          delete root.dataset.direction
        }
      })
    }

    function followKeyboard(event) {
      const el = event.target
      if (!el.matches(':focus-visible') || el.closest('dialog') || el.matches('[data-scene]')) return
      const section = el.closest('[data-scene]')
      if (!section) return
      const { top, end } = panels.find(item => item.name === section.id)
      const y = window.scrollY
      if (y < top || y + height > end) {
        window.scrollTo({ top: Math.max(top, Math.min(end - height, y)), behavior: 'instant' })
      }
    }
    const resize = new ResizeObserver(measure)
    function watch() {
      resize.disconnect()
      resize.observe(main)
      main.querySelectorAll('.scene-layer').forEach(node => resize.observe(node))
      measure()
    }
    const children = new MutationObserver(watch)
    children.observe(main, { childList: true })
    watch()
    reduced.addEventListener('change', measure)
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', measure)
    document.addEventListener('click', navigate)
    document.addEventListener('focusin', followKeyboard)
    return () => {
      resize.disconnect()
      children.disconnect()
      transition?.skipTransition()
      reduced.removeEventListener('change', measure)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', measure)
      document.removeEventListener('click', navigate)
      document.removeEventListener('focusin', followKeyboard)
      cancelAnimationFrame(frame)
    }
  }, [bar])
  return active
}
