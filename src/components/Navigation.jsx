import { media } from '../data/media'
import useSceneScroll from './useSceneScroll'
import { useEffect, useRef, useState } from 'react'
import { ArrowUp, ArrowUpRight, Menu, X } from 'lucide-react'
import { sections } from '../data/profile'

const menuLabels = { Home: 'Intro', About: 'About Me' }

export function Brand() {
  return (
    <a className="brand" href="#home" aria-label="Menna El-Sobky, home">
      <img width="40" height="32" src={media('/monogram.svg')} alt="" />
      <span>Menna<span>.</span></span>
    </a>
  )
}

export default function Navigation() {
  const [open, setOpen] = useState(false)
  const bar = useRef(null)
  const toggle = useRef(null)
  const header = useRef(null)
  const active = useSceneScroll(bar)
  useEffect(() => {
    if (!open) return
    function dismiss(event) {
      if (!header.current.contains(event.target)) setOpen(false)
    }
    function escape(event) {
      if (event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }
    document.addEventListener('pointerdown', dismiss)
    document.addEventListener('focusin', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('pointerdown', dismiss)
      document.removeEventListener('focusin', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [open])

  return (
    <>
      <div className="progress-bar" aria-hidden="true" ref={bar} />
      <header className="floating-nav" ref={header} onClick={e => {
        if (e.target.closest('a')) setOpen(false)
      }}>
        <div className="shell nav-inner">
          <Brand />
          <button type="button" className="menu-toggle icon-button" ref={toggle} aria-expanded={open}
            aria-controls="site-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
          <nav aria-label="Main" id="site-menu" className={open ? 'site-menu is-open' : 'site-menu'}>
            {sections.map(name => (
              <a key={name} href={'#' + name.toLowerCase()} aria-current={active === name ? 'location' : undefined}>
                {menuLabels[name] ?? name}
              </a>
            ))}
          </nav>
          <a href="#contact" className="button primary talk" aria-current={active === 'Contact' ? 'location' : undefined}>
            Let’s talk <ArrowUpRight size={18} />
          </a>
        </div>
      </header>
      <a href="#home" aria-label="Back to top" tabIndex={active === 'Home' ? -1 : 0}
        className={active === 'Home' ? 'icon-button back-top' : 'icon-button back-top visible'}>
        <ArrowUp size={19} />
      </a>
    </>
  )
}
