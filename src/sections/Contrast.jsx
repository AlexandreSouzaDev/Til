import { useRef } from 'react'
import Waveform from '../components/Waveform'
import { ANIMATE, gsap, SplitText, useGSAP } from '../lib/gsap'
import { relayPhrases } from '../data/content'

const bar = (letter, i) => 22 + ((letter.charCodeAt(0) * 7 + i * 13) % 78)

function Lane({ sound }) {
  return (
    <div className={`lane ${sound ? 'is-sound' : 'is-text'}`} aria-hidden="true">
      <div className="lane-track">
        {[0, 1, 2].flatMap((copy) => relayPhrases.map((phrase) => (
          <span className="pill" key={copy + phrase}>
            <span>{phrase}</span>
            {sound && (
              <span className="pill-bars">
                {[...phrase].map((letter, i) => <i key={i} style={{ height: `${bar(letter, i)}%`, '--i': i % 5 }} />)}
              </span>
            )}
          </span>
        )))}
      </div>
    </div>
  )
}

export default function Contrast() {
  const root = useRef(null)

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      const split = SplitText.create('.contrast-text', { type: 'words' })
      gsap.from(split.words, {
        opacity: 0.18,
        stagger: 0.06,
        ease: 'none',
        scrollTrigger: { trigger: '.contrast-text', start: 'top 82%', end: 'bottom 48%', scrub: true },
      })
      return () => split.revert()
    })
  }, { scope: root })

  return (
    <section className="contrast" ref={root}>
      <div className="container">
        <h2 className="title-xl">Conversa sem<br /> pedir pra repetir</h2>
        <p className="lead contrast-text">
          Cansa completar frase no chute, rir na hora errada e fingir que entendeu. Com a legenda na tela, você volta a participar do assunto com a família, no trabalho e no balcão da padaria.
        </p>
        <div className="relay">
          <div className="relay-side is-talk">
            <h3>Eles falam</h3>
            <Waveform shape="bars" />
            <Lane sound />
          </div>
          <div className="relay-side is-read">
            <h3>Você lê</h3>
            <Waveform shape="curve" />
            <Lane />
          </div>
        </div>
      </div>
    </section>
  )
}
