import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'

export const formatNumber = (number) => String(number).padStart(2, '0')

export default function ProjectModal({ project, index, total, move, onClose, reduced }) {
  const dialog = useRef(null)
  const closeButton = useRef(null)
  const [closing, setClosing] = useState(false)

  useEffect(() => {
    const element = dialog.current
    const previousOverflow = document.body.style.overflow
    element.showModal()
    closeButton.current.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
    }
  }, [])

  useEffect(() => {
    if (!closing) return
    const timer = window.setTimeout(onClose, 220)
    return () => window.clearTimeout(timer)
  }, [closing, onClose])

  function close() {
    if (reduced) onClose()
    else setClosing(true)
  }

  return (
    <dialog
      ref={dialog} className="project-modal" data-closing={closing}
      aria-labelledby="project-title"
      onCancel={(event) => { event.preventDefault(); close() }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault()
          move(event.key === 'ArrowLeft' ? -1 : 1)
        }
      }}
    >
      <header className="modal-header">
        <p className="eyebrow">Projeto {formatNumber(index + 1)} / {formatNumber(total)}</p>
        <button ref={closeButton} className="icon-button" type="button" onClick={close} aria-label="Fechar projeto"><X /></button>
      </header>
      <div className="modal-content" key={project.id}>
        <div className="modal-gallery">
          <img src={project.cover} alt={project.alt} />
          {project.images.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" />)}
        </div>
        <div className="modal-copy" aria-live="polite">
          <p className="eyebrow">{project.category}</p>
          <h2 id="project-title">{project.title}</h2>
          <p>{project.description}</p>
        </div>
      </div>
      <div className="modal-navigation">
        <button type="button" onClick={() => move(-1)}><ArrowLeft size={18} /> Anterior</button>
        <button type="button" onClick={() => move(1)}>Próximo <ArrowRight size={18} /></button>
      </div>
    </dialog>
  )
}
