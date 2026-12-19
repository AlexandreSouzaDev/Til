import { useRef } from 'react'
import { Mark } from '../components/Logo'
import { ANIMATE, gsap, useGSAP } from '../lib/gsap'
import { setMotion, useMotion } from '../lib/motion'
import { articles, author, products } from '../data/content'

export default function Footer() {
  const root = useRef(null)
  const motion = useMotion()

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      gsap.from('.wordmark > *', {
        yPercent: 105, stagger: 0.12, ease: 'power2.out',
        scrollTrigger: { trigger: '.wordmark', start: 'top bottom', end: 'bottom bottom', scrub: 0.5 },
      })
    })
  }, { scope: root })

  return (
    <footer className="site-footer" ref={root}>
      <div className="container">
        <ul className="row g-2 g-md-3 footer-tiles">
          {products.map(([icon, label, href]) => (
            <li className="col-sm-6" key={label}>
              <a href={href}><i className={`bi ${icon}`} aria-hidden="true" />{label}</a>
            </li>
          ))}
        </ul>

        <div className="row gy-4 footer-columns">
          <div className="col-6 col-md-4">
            <h2>Aplicativo</h2>
            <ul>
              <li><a href="#recursos">Recursos</a></li>
              <li><a href="#motivo">Por que existe</a></li>
              <li><a href="#lista">Quero o Til</a></li>
            </ul>
          </div>
          <div className="col-6 col-md-4">
            <h2>Conversas</h2>
            <ul>
              {articles.map((article) => <li key={article.id}><a href="#conversas">{article.tag}</a></li>)}
            </ul>
          </div>
          <div className="col-12 col-md-4">
            <h2>Quem fez</h2>
            <ul>
              <li><a href={author.portfolio} target="_blank" rel="noreferrer">Portfólio</a></li>
              <li><a href={author.github} target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href={author.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            </ul>
          </div>
        </div>

        <div className="wordmark" aria-hidden="true">
          <Mark />
          <span>T</span><span>i</span><span>l</span>
        </div>

        <div className="footer-end">
          <p>Til é um projeto conceitual de {author.name}. Marca, aplicativo e conversas são fictícios.</p>
          <button type="button" onClick={() => setMotion(!motion)}>
            <i className={`bi ${motion ? 'bi-pause-fill' : 'bi-play-fill'}`} aria-hidden="true" />
            {motion ? 'Pausar animações' : 'Ligar animações'}
          </button>
        </div>
      </div>
    </footer>
  )
}
