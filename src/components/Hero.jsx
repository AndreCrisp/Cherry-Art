import { Component, lazy, Suspense, useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Asterisk } from 'lucide-react'
import { whatsapp } from '../data/site'
import logo from '../../style/images/Logo.png'

const Cherry3D = lazy(() => import('./Cherry3D'))

function ArtworkFallback() {
  return <img className="artwork-fallback" src={logo} alt="" />
}

class CherryBoundary extends Component {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  render() {
    return this.state.failed ? <ArtworkFallback /> : this.props.children
  }
}

export default function Hero({ reduced, compact }) {
  const hero = useRef(null)
  const pointer = useRef({ x: 0, y: 0 })
  const [visible, setVisible] = useState(true)
  const [webgl, setWebgl] = useState(false)

  useEffect(() => {
    try {
      const context = document.createElement('canvas').getContext('webgl2')
      setWebgl(Boolean(context))
      context?.getExtension('WEBGL_lose_context')?.loseContext()
    } catch {
      setWebgl(false)
    }

    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting))
    observer.observe(hero.current)
    return () => observer.disconnect()
  }, [])

  function trackPointer(event) {
    if (compact || reduced || event.pointerType !== 'mouse') return
    const rect = hero.current.getBoundingClientRect()
    pointer.current = {
      x: ((event.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((event.clientY - rect.top) / rect.height - 0.5) * 2,
    }
  }

  return (
    <section id="inicio" className="hero shell" ref={hero} onPointerMove={trackPointer} onPointerLeave={() => { pointer.current = { x: 0, y: 0 } }}>
      <div className="hero-main">
        <div className="hero-copy">
          <p className="eyebrow hero-intro"><Asterisk size={18} aria-hidden="true" /> Design criativo • Identidade visual • Comunicação</p>
          <h1 className="hero-title">Marcas que são<br className="hero-break" /> feitas para serem <em>lembradas.</em></h1>
          <p className="hero-description">Transformando ideias em identidades visuais que conectam, encantam e comunicam.</p>
          <div className="hero-actions">
            <a className="button button-red" href="#projetos">Conheça meus projetos <ArrowDownRight size={18} /></a>
            <a className="text-link" href={whatsapp} target="_blank" rel="noopener noreferrer">Vamos conversar <ArrowUpRight size={17} /></a>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="art-type"><span>CHERRY</span><span>ART</span></div>
          <div className="artwork">
            {webgl ? (
              <CherryBoundary>
                <Suspense fallback={null}>
                  <Cherry3D hero={hero} pointer={pointer} motion={!reduced} visible={visible} compact={compact} fallback={<ArtworkFallback />} />
                </Suspense>
              </CherryBoundary>
            ) : <ArtworkFallback />}
          </div>
          <Asterisk className="art-mark" strokeWidth={1} />
        </div>
      </div>
      <div className="hero-bottom">
        <a href="#sobre" className="scroll-link"><ArrowDown size={15} /> Role para explorar</a>
        <span>Ana Vitória <span aria-hidden="true">/</span> Design gráfico</span>
      </div>
    </section>
  )
}
