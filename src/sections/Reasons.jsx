import { useRef } from 'react'
import Marquee from '../components/Marquee'
import Photo from '../components/Photo'
import { ANIMATE, gsap, useGSAP } from '../lib/gsap'
import { snippets } from '../data/content'
import person from '../assets/img/pessoa-ceu.webp'

const renderSnippet = ([text, icon, source]) => (
  <figure className="snippet">
    <blockquote>{text}</blockquote>
    <figcaption><i className={`bi ${icon}`} aria-hidden="true" />{source}</figcaption>
  </figure>
)

export default function Reasons() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      const scrollTrigger = { trigger: '.portrait', start: 'top bottom', end: 'bottom bottom', scrub: true }
      gsap.fromTo('.portrait', { clipPath: 'inset(9% 7% 0% 7% round 64px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 36px)', ease: 'none', scrollTrigger: { ...scrollTrigger, end: 'top 25%' },
      })
      gsap.from('.portrait p', { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power3.out', scrollTrigger: { trigger: '.portrait', start: 'top 42%' } })
      gsap.fromTo('.portrait img', { yPercent: 12 }, { yPercent: 0, ease: 'none', scrollTrigger })
    })
  }, { scope: root })

  return (
    <section className="sheet reasons" id="motivo" ref={root}>
      <div className="container">
        <h2 className="title-xl">Feito para quem cansou de só balançar a cabeça</h2>
        <div className="portrait">
          <p>“Aham, sim, claro” não é conversa. Quando a legenda aparece, dá para discordar, perguntar e contar a piada de volta.</p>
          <Photo src={person} width="1400" height="1242" loading="lazy" alt="Senhor de barba branca e jaqueta azul sorri ao ar livre" />
        </div>
      </div>
      <p className="container reasons-note">Frases que poderiam ter passado batido</p>
      <Marquee className="snippets" label="Exemplos de legendas" items={snippets[0]} render={renderSnippet} duration={58} />
      <Marquee className="snippets" label="Mais exemplos de legendas" items={snippets[1]} render={renderSnippet} duration={66} reverse />
    </section>
  )
}
