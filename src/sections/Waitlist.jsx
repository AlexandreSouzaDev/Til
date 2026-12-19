import { useRef, useState } from 'react'
import Button from '../components/Button'
import { ANIMATE, gsap, useGSAP } from '../lib/gsap'
import scene from '../assets/img/leitura.webp'
import sceneMobile from '../assets/img/leitura-celular.webp'

export default function Waitlist() {
  const root = useRef(null)
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  useGSAP(() => {
    gsap.matchMedia().add(ANIMATE, () => {
      gsap.fromTo('.wait-scene img', { scale: 1.1 }, {
        scale: 1, ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom bottom', scrub: true },
      })
    })
  }, { scope: root })

  const submit = (event) => {
    event.preventDefault()
    const valid = /^\S+@\S+\.\S{2,}$/.test(email)
    setStatus(valid ? 'done' : 'error')
    if (valid) setEmail('')
  }

  return (
    <section className="sheet wait" id="lista" ref={root}>
      <picture className="wait-scene">
        <source media="(min-width: 768px)" srcSet={scene} />
        <img src={sceneMobile} loading="lazy" alt="Mulher de óculos e blusa branca, de olhos baixos, lê e faz anotações em um jardim" />
      </picture>
      <div className="container">
        <ul className="facts">
          <li><i className="bi bi-tag" aria-hidden="true" /> Grátis</li>
          <li><i className="bi bi-slash-circle" aria-hidden="true" /> Sem anúncio</li>
          <li><i className="bi bi-lock" aria-hidden="true" /> Fica no aparelho</li>
        </ul>
        <h2 className="title-xl">Comece a ler suas ligações</h2>
        <form className="wait-form" onSubmit={submit} noValidate>
          <label htmlFor="email">Deixe seu e-mail e receba o convite quando o aplicativo sair.</label>
          <div>
            <input
              id="email"
              type="email"
              className="form-control"
              placeholder="voce@exemplo.com"
              autoComplete="email"
              value={email}
              aria-invalid={status === 'error'}
              aria-describedby="email-status"
              onChange={(event) => { setEmail(event.target.value); setStatus('idle') }}
            />
            <Button as="button" type="submit">Quero o Til</Button>
          </div>
          <p id="email-status" role="status" className={`is-${status}`}>
            {{
              idle: 'Projeto conceitual: o e-mail não sai do seu navegador.',
              error: 'Esse e-mail está incompleto. Confira o que vem depois do @.',
              done: 'Pronto, você está na lista do Til.',
            }[status]}
          </p>
        </form>
      </div>
    </section>
  )
}
