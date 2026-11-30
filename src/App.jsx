import { useEffect, useRef, useSyncExternalStore } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Portfolio from './components/Portfolio'
import { Contact, Footer, Marquee } from './components/Closing'

gsap.registerPlugin(ScrollTrigger)

function mediaQuery(query) {
  const media = window.matchMedia(query)
  return [
    (callback) => {
      media.addEventListener('change', callback)
      return () => media.removeEventListener('change', callback)
    },
    () => media.matches,
  ]
}

const reducedMotion = mediaQuery('(prefers-reduced-motion: reduce)')
const compactLayout = mediaQuery('(max-width: 820px)')

export default function App() {
  const page = useRef(null)
  const reduced = useSyncExternalStore(...reducedMotion)
  const compact = useSyncExternalStore(...compactLayout)

  useEffect(() => {
    if (reduced) return
    const context = gsap.context(() => {
      gsap.from('.hero-intro, .hero-title, .hero-description, .hero-actions', {
        y: 18, opacity: 0, duration: 0.65, stagger: 0.095, ease: 'power2.out', clearProps: 'transform,opacity',
      })
      gsap.from('.hero-art', { y: 25, opacity: 0, duration: 0.9, ease: 'power2.out', clearProps: 'transform,opacity' })
      gsap.utils.toArray('[data-reveal]').forEach((element) => {
        gsap.from(element, {
          y: 22, opacity: 0, duration: 0.65, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: element, start: 'top 94%', once: true },
        })
      })
    }, page)

    return () => context.revert()
  }, [reduced])

  return (
    <div ref={page}>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header compact={compact} />
      <main id="conteudo">
        <Hero reduced={reduced} compact={compact} />
        <About />
        <Portfolio reduced={reduced} />
        <Marquee />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
