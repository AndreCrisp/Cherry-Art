import { Asterisk } from 'lucide-react'
import portrait from '../../style/images/FotoSobreMim.jpeg'

export default function About() {
  return (
    <section id="sobre" className="about shell section-space" aria-labelledby="about-title">
      <figure className="portrait" data-reveal>
        <div className="portrait-image"><img src={portrait} alt="Retrato da designer Ana Vitória" loading="lazy" decoding="async" /></div>
        <figcaption><span>Ana Vitória</span><Asterisk size={22} aria-hidden="true" /></figcaption>
      </figure>
      <div className="about-copy">
        <p className="eyebrow" data-reveal>A criativa por trás da Cherry Art</p>
        <h2 id="about-title" data-reveal>Prazer, sou <em>Ana Vitória.</em></h2>
        <p data-reveal>Olá! Sou Ana Vitória, criativa por trás da Cherry Art.</p>
        <p data-reveal>Minha trajetória no design nasceu da paixão pela comunicação visual e pela possibilidade de transformar ideias em algo que conecta pessoas e marcas.</p>
        <p data-reveal>Minha formação em Design Gráfico e meus estudos em Marketing Digital vêm ampliando meu olhar sobre criatividade, estratégia e comunicação. Ao longo dessa jornada, venho desenvolvendo projetos, explorando diferentes possibilidades visuais e aprimorando minhas habilidades para criar soluções que vão além da estética.</p>
        <p data-reveal>Na Cherry Art, trabalho com identidade visual, design para redes sociais e criação de materiais gráficos, sempre buscando entender a essência de cada negócio para desenvolver uma comunicação autêntica, coerente e que gere conexão com seu público.</p>
        <p data-reveal>Acredito que toda marca tem uma história para contar, e meu papel é ajudar a transformá-la em uma identidade visual que transmita confiança, personalidade e profissionalismo.</p>
        <p className="about-quote" data-reveal>Mais do que criar artes, quero construir marcas que sejam lembradas.</p>
        <p data-reveal>Se você tem uma ideia, um negócio ou deseja dar um novo olhar à sua marca, será um prazer fazer parte dessa história!</p>
      </div>
    </section>
  )
}
