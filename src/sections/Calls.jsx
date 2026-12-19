import { useEffect, useRef, useState } from 'react'
import Button from '../components/Button'
import Phone from '../components/Phone'
import useInView from '../hooks/useInView'
import { useMotion } from '../lib/motion'
import { ANIMATE, gsap, ScrollTrigger, useGSAP } from '../lib/gsap'
import { callTabs, features } from '../data/content'

const DELAY = 7000

export default function Calls() {
  const root = useRef(null)
  const stage = useRef(null)
  const inView = useInView(stage, '-25% 0px')
  const motion = useMotion()
  const [index, setIndex] = useState(0)
  const [manual, setManual] = useState(false)
  const playing = inView && motion && !manual

  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => setIndex((i) => (i + 1) % callTabs.length), DELAY)
    return () => clearTimeout(id)
  }, [playing, index])

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      gsap.from('.phone', {
        y: 120, rotate: 5, ease: 'none',
        scrollTrigger: { trigger: '.stage', start: 'top 90%', end: 'top 20%', scrub: 0.6 },
      })
      gsap.set('.feature', { autoAlpha: 0, y: 26 })
      ScrollTrigger.batch('.feature', {
        start: 'top 92%',
        once: true,
        onEnter: (items) => gsap.to(items, { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' }),
      })
    })
  }, { scope: root })

  const choose = (i) => {
    setManual(true)
    setIndex(i)
  }

  const onKeyDown = (event) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key]
    if (!step) return
    event.preventDefault()
    const next = (index + step + callTabs.length) % callTabs.length
    choose(next)
    document.getElementById(`aba-${callTabs[next].id}`).focus()
  }

  const tab = callTabs[index]

  return (
    <section className="sheet calls" id="chamadas" ref={root}>
      <div className="container">
        <div className="section-head">
          <h2 className="title-icon">
            <span className="icon-tile"><i className="bi bi-telephone-fill" aria-hidden="true" /></span>
            <span>Ligar <span className="soft">ficou legível</span></span>
          </h2>
          <p>Telefone não precisa ser um teste de audição. Atenda, leia no seu tempo e responda do jeito que for mais fácil.</p>
          <Button>Quero o Til</Button>
        </div>

        <div className="stage" ref={stage}>
          <div className="row g-4 g-lg-5 align-items-center">
            <div className="col-lg-6">
              <div className="stage-tabs" role="tablist" aria-orientation="vertical" aria-label="O que o Til faz em uma ligação" onKeyDown={onKeyDown}>
                {callTabs.map((item, i) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`aba-${item.id}`}
                    aria-selected={i === index}
                    aria-controls="tela"
                    tabIndex={i === index ? 0 : -1}
                    onClick={() => choose(i)}
                  >
                    <span className="stage-tab-title"><i className={`bi ${item.icon}`} aria-hidden="true" />{item.title}</span>
                    <span className="stage-tab-text"><span>{item.text}</span></span>
                    {i === index && playing && <span className="stage-progress" style={{ animationDuration: `${DELAY}ms` }} />}
                  </button>
                ))}
              </div>
            </div>
            <div className="col-lg-6" id="tela" role="tabpanel" aria-labelledby={`aba-${tab.id}`} onPointerDown={() => setManual(true)} onFocus={() => setManual(true)}>
              <Phone screen={tab.id} active={inView} />
            </div>
          </div>
        </div>

        <ul className="row g-2 g-md-3 features" id="recursos">
          {features.map(([icon, title, text]) => (
            <li className="col-md-6 feature" key={title}>
              <div className="feature-card">
                <i className={`bi ${icon}`} aria-hidden="true" />
                <div><h3>{title}</h3><p>{text}</p></div>
              </div>
            </li>
          ))}
          <li className="col-md-6 feature">
            <a className="feature-card is-link" href="#lista">
              <i className="bi bi-arrow-down" aria-hidden="true" />
              <h3>Quero o Til</h3>
            </a>
          </li>
        </ul>
      </div>
    </section>
  )
}
