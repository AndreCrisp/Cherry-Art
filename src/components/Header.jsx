import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import logo from '../../style/images/Logo.png'
import { navigation, whatsapp } from '../data/site'

export default function Header({ compact }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('inicio')
  const [scrolled, setScrolled] = useState(false)
  const toggle = useRef(null)

  useEffect(() => {
    const sections = navigation.map(([id]) => document.getElementById(id))
    let frame = 0
    function update() {
      frame = 0
      const readingLine = Math.min(window.innerHeight * 0.36, 270)
      const current = sections.findLast((section) => section.getBoundingClientRect().top <= readingLine)
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3
      setActive(atBottom ? 'contato' : current?.id || 'inicio')
      setScrolled(window.scrollY > 20)
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="site-header" data-scrolled={scrolled} onKeyDown={(event) => {
      if (open && event.key === 'Escape') {
        setOpen(false)
        toggle.current.focus()
      }
    }}>
      <div className="header-inner shell">
        <a className="brand" href="#inicio" aria-label="Cherry Art, início" onClick={() => setOpen(false)}>
          <img src={logo} alt="" width="50" height="50" />
          <span>Cherry Art<span className="brand-dot">.</span></span>
        </a>
        <button ref={toggle} className="menu-toggle icon-button" type="button" aria-expanded={open && compact} aria-controls="site-navigation" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        <nav id="site-navigation" className="header-nav" data-open={open && compact} inert={compact && !open} aria-label="Menu principal">
          {navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="button button-red" href={whatsapp} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Vamos conversar <ArrowUpRight size={16} /></a>
        </nav>
      </div>
    </header>
  )
}
