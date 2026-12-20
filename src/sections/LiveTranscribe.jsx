import { useRef } from 'react'
import Button from '../components/Button'
import Photo from '../components/Photo'
import useCaptions from '../hooks/useCaptions'
import useInView from '../hooks/useInView'
import useSpeech from '../hooks/useSpeech'
import { useMotion } from '../lib/motion'
import { ANIMATE, gsap, useGSAP } from '../lib/gsap'
import { groupTalk } from '../data/content'
import scene from '../assets/img/amigos.webp'
import sceneMobile from '../assets/img/amigos-celular.webp'

export default function LiveTranscribe() {
  const root = useRef(null)
  const panel = useRef(null)
  const inView = useInView(panel)
  const motion = useMotion()
  const { listening, lines, interim, error, start, stop } = useSpeech()
  const demo = useCaptions(groupTalk, { active: inView && !listening, speed: 240, hold: 18 })
  const heard = listening || lines.length > 0

  const toggle = () => {
    if (listening) return stop()
    start()
    panel.current.scrollIntoView({ block: 'center', behavior: motion ? 'smooth' : 'auto' })
  }

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      gsap.fromTo('.live-scene', { yPercent: -7 }, {
        yPercent: 0, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    })
  }, { scope: root })

  return (
    <section className="sheet live" id="ao-vivo" ref={root}>
      <Photo className="live-scene" src={scene} mobileSrc={sceneMobile} loading="lazy" alt="Quatro amigos abraçados, de costas, olhando o pôr do sol em um campo" />
      <div className="container">
        <div className="section-head">
          <h2 className="title-icon">
            <span className="icon-tile"><i className="bi bi-chat-square-text-fill" aria-hidden="true" /></span>
            Transcrição ao vivo
          </h2>
          <p>Ponha o celular na mesa e leia a conversa em volta, com uma cor para cada pessoa. Esta demonstração usa o reconhecimento de voz do seu navegador.</p>
          <Button as="button" type="button" onClick={toggle}>
            {listening ? 'Parar de ouvir' : 'Testar com a minha voz'}
          </Button>
        </div>

        <div className="live-panel" ref={panel}>
          <p className="live-status">
            <span className={`live-dot ${listening ? 'is-on' : ''}`} />
            {listening ? 'Ouvindo você' : heard ? 'O que você disse' : 'Exemplo em grupo'}
          </p>
          {error && <p className="live-error" role="alert">{error}</p>}
          <div className="live-lines" aria-live={listening ? 'polite' : 'off'}>
            {heard ? (
              <>
                {lines.map((text, i) => <p key={i}>{text}</p>)}
                {interim && <p className="is-interim">{interim}</p>}
                {listening && !lines.length && !interim && <p className="is-interim">Pode falar…</p>}
              </>
            ) : demo.map((line) => line.shown && (
              <p key={line.who}><b className={`tone-${line.tone}`}>{line.who}</b>{line.shown}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
