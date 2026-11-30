import { ArrowUp, ArrowUpRight, Asterisk, Instagram, MessageCircle } from 'lucide-react'
import logo from '../../style/images/Logo.png'
import { instagram, navigation, whatsapp } from '../data/site'

export function Marquee() {
  const words = ['Criatividade', 'Identidade', 'Conexão', 'Personalidade', 'Design']
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <div key={copy} className="marquee-copy">
            {words.map((word) => <span key={word}>{word}<Asterisk size={26} strokeWidth={1.5} /></span>)}
          </div>
        ))}
      </div>
    </div>
  )
}

export function Contact() {
  return (
    <section id="contato" className="contact" aria-labelledby="contact-title">
      <div className="shell contact-inner">
        <div>
          <p className="eyebrow" data-reveal>Contato</p>
          <h2 id="contact-title" data-reveal>Vamos criar algo<br /> incrível juntos?</h2>
        </div>
        <div className="contact-copy" data-reveal>
          <p>Toda grande marca começa com uma ideia. Vamos transformar a sua em algo que merece ser lembrado?</p>
          <div className="contact-actions">
            <a className="button button-cream" href={whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Vamos conversar <ArrowUpRight size={18} /></a>
            <a className="button button-outline" href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={19} /> Conheça meu Instagram <ArrowUpRight size={18} /></a>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="shell site-footer">
      <div className="footer-main">
        <div>
          <a className="brand" href="#inicio" aria-label="Cherry Art, início"><img src={logo} alt="" width="50" height="50" /><span>Cherry Art<span className="brand-dot">.</span></span></a>
          <p>Criatividade que conecta.</p>
        </div>
        <nav aria-label="Links rápidos">{navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav>
        <nav aria-label="Redes sociais">
          <a href={instagram} target="_blank" rel="noopener noreferrer">Instagram <ArrowUpRight size={14} /></a>
          <a href={whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight size={14} /></a>
        </nav>
        <a className="icon-button" href="#inicio" aria-label="Voltar ao topo"><ArrowUp size={20} /></a>
      </div>
      <p className="copyright">© {new Date().getFullYear()} Cherry Art. Todos os direitos reservados.</p>
    </footer>
  )
}
