import { useCallback, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { A11y } from 'swiper/modules'
import 'swiper/css'
import { projects } from '../data/projects'
import ProjectModal, { formatNumber } from './ProjectModal'

export default function Portfolio({ reduced }) {
  const gallery = useRef(null)
  const opener = useRef(null)
  const [current, setCurrent] = useState(0)
  const [progress, setProgress] = useState(0)
  const [edges, setEdges] = useState({ start: true, end: false })
  const [opened, setOpened] = useState(null)

  function sync(swiper) {
    setCurrent(swiper.isEnd ? projects.length - 1 : swiper.activeIndex)
    setProgress(Math.min(1, Math.max(0, swiper.progress || 0)))
    setEdges({ start: swiper.isBeginning, end: swiper.isEnd })
  }

  const close = useCallback(() => {
    setOpened(null)
    requestAnimationFrame(() => opener.current?.focus({ preventScroll: true }))
  }, [])

  return (
    <section id="projetos" className="portfolio section-space" aria-labelledby="portfolio-title">
      <div className="shell portfolio-head">
        <div>
          <p className="eyebrow" data-reveal>Portfólio criativo</p>
          <h2 id="portfolio-title" data-reveal>Ideias que<br /> ganharam <em>forma.</em></h2>
        </div>
        <p data-reveal>Cada projeto carrega uma história, uma identidade e uma maneira única de se conectar com o mundo.</p>
      </div>
      <div className="shell portfolio-gallery">
        <Swiper
          id="projetos-galeria" modules={[A11y]}
          onSwiper={(swiper) => { gallery.current = swiper; sync(swiper) }}
          onProgress={sync} onSlideChange={sync} onResize={sync}
          spaceBetween={16} slidesPerView={1.12} grabCursor
          breakpoints={{ 600: { slidesPerView: 1.55, spaceBetween: 22 }, 1000: { slidesPerView: 1.83, spaceBetween: 28 } }}
          slidesOffsetAfter={0} speed={reduced ? 0 : 550}
          a11y={{ slideLabelMessage: '{{index}} de {{slidesLength}}', scrollOnFocus: true }}
        >
          {projects.map((project, index) => (
            <SwiperSlide key={project.slug}>
              <button className="project-card" type="button" aria-label={`Abrir projeto ${project.title}`} onClick={(event) => {
                opener.current = event.currentTarget
                setOpened(index)
              }}>
                <span className="project-image">
                  <img src={project.cover} alt={project.alt} loading="lazy" decoding="async" />
                  <span className="project-open" aria-hidden="true"><ArrowUpRight size={24} /></span>
                  <span className="project-description">{project.description}</span>
                </span>
                <span className="project-caption">
                  <span className="project-name">{project.title}</span>
                  <span className="project-category">{project.category}</span>
                </span>
              </button>
            </SwiperSlide>
          ))}
        </Swiper>
        <div className="gallery-controls">
          <span className="gallery-count" aria-live="polite">{formatNumber(current + 1)} <span>/ {formatNumber(projects.length)}</span></span>
          <div className="gallery-progress" aria-hidden="true"><span style={{ width: `${100 * (1 + progress * (projects.length - 1)) / projects.length}%` }} /></div>
          <button className="icon-button" type="button" aria-label="Projeto anterior" aria-controls="projetos-galeria" disabled={edges.start} onClick={() => gallery.current.slidePrev()}><ArrowLeft size={20} /></button>
          <button className="icon-button" type="button" aria-label="Próximo projeto" aria-controls="projetos-galeria" disabled={edges.end} onClick={() => gallery.current.slideNext()}><ArrowRight size={20} /></button>
        </div>
      </div>
      {opened !== null && <ProjectModal project={projects[opened]} index={opened} total={projects.length} move={(step) => setOpened((index) => (index + step + projects.length) % projects.length)} onClose={close} reduced={reduced} />}
    </section>
  )
}
