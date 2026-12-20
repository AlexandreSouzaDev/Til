import { useRef } from 'react'
import Button from '../components/Button'
import Marquee from '../components/Marquee'
import Photo from '../components/Photo'
import { Mark } from '../components/Logo'
import useCaptions from '../hooks/useCaptions'
import { ANIMATE, gsap, SplitText, useGSAP } from '../lib/gsap'
import { heroLines, places } from '../data/content'
import person from '../assets/img/pessoa-hero.webp'
import clouds from '../assets/img/nuvens.webp'

export default function Hero() {
  const root = useRef(null)
  const lines = useCaptions(heroLines, { speed: 230, hold: 16 })
  const current = lines.findLast((line) => line.shown) ?? lines[0]

  useGSAP(() => {
    const mm = gsap.matchMedia()

    mm.add(ANIMATE, () => {
      const title = SplitText.create('h1', {
        type: 'lines',
        mask: 'lines',
        linesClass: 'hero-line',
        autoSplit: true,
        onSplit: ({ lines: rows }) => gsap.from(rows, { yPercent: 120, duration: 1.1, stagger: 0.09, ease: 'power4.out' }),
      })

      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('.hero-person', { yPercent: 14, duration: 1.5 }, 0)
        .from('.hero-aside > *', { autoAlpha: 0, y: 18, duration: 0.8, stagger: 0.09 }, 0.45)
        .from('.hero-bubble, .hero-cue', { autoAlpha: 0, scale: 0.8, duration: 0.6, stagger: 0.18, ease: 'back.out(1.6)' }, 1)
        .fromTo('.hero-trail line', { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 2.6, ease: 'power1.inOut' }, 0.6)

      gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
        .to('.hero-figure', { yPercent: 9, ease: 'none' }, 0)
        .to('.hero-copy', { y: -70, ease: 'none' }, 0)
        .to('.hero-clouds', { yPercent: 22, ease: 'none' }, 0)

      return () => title.revert()
    })
  }, { scope: root })

  return (
    <>
      <section className="hero" id="inicio" ref={root}>
        <div className="hero-clouds" aria-hidden="true">
          <img src={clouds} alt="" />
          <img src={clouds} alt="" />
        </div>
        <svg className="hero-trail" viewBox="0 0 300 300" aria-hidden="true">
          <line x1="10" y1="290" x2="290" y2="10" pathLength="1" />
        </svg>

        <div className="container hero-copy">
          <div className="row gy-4 align-items-end">
            <div className="col-lg-7">
              <h1>Suas ligações, escritas enquanto acontecem</h1>
            </div>
            <div className="col-lg-5 hero-aside">
              <ul className="facts">
                <li><i className="bi bi-tag" aria-hidden="true" /> Grátis</li>
                <li><i className="bi bi-slash-circle" aria-hidden="true" /> Sem anúncio</li>
                <li><i className="bi bi-lock" aria-hidden="true" /> Fica no aparelho</li>
              </ul>
              <p>O Til transforma a voz do outro lado em texto, na hora. Você lê, responde e não perde uma palavra.</p>
              <Button>Quero o Til</Button>
            </div>
          </div>
        </div>

        <div className="hero-figure">
          <Photo className="hero-person" src={person} width="1500" height="1385" fetchPriority="high" alt="Mulher ruiva de camisa azul dá risada olhando para o lado" />
          <p className="hero-bubble">
            <span className="hero-bubble-icon"><Mark /></span>
            <span aria-hidden="true">{current.shown || '…'}</span>
            <span className="visually-hidden">Exemplo de legenda: {heroLines.map((line) => line.text).join(' ')}</span>
          </p>
          <p className="hero-cue"><i className="bi bi-emoji-laughing" aria-hidden="true" /> risos</p>
        </div>
      </section>

      <section className="sheet places" aria-label="Onde o Til ajuda">
        <div className="container">
          <div className="places-bar">
            <p>O Til ajuda em</p>
            <Marquee label="Situações" items={places} duration={46} render={([icon, text]) => (
              <span className="place"><i className={`bi ${icon}`} aria-hidden="true" />{text}</span>
            )} />
          </div>
          <p className="places-note">
            <i className="bi bi-ear" aria-hidden="true" />
            De graça para quem é surdo, ouve pouco ou só entende melhor lendo
          </p>
        </div>
      </section>
    </>
  )
}
