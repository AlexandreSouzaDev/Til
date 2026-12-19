import { useEffect, useState } from 'react'
import Logo from './Logo'
import Button from './Button'

const resources = [
  ['Legendas de chamada', '#chamadas'],
  ['Transcrição ao vivo', '#ao-vivo'],
  ['Todos os recursos', '#recursos'],
]
const links = [
  ['Por que existe', '#motivo'],
  ['Conversas', '#conversas'],
  ['Dúvidas', '#duvidas'],
]

export default function Navbar() {
  const [stuck, setStuck] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setStuck(y > 40)
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 600)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={`site-nav ${stuck ? 'is-stuck' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="container">
        <nav className="nav-bar" aria-label="Principal">
          <Logo />
          <ul className="nav-links d-none d-lg-flex">
            <li className="dropdown">
              <button type="button" data-bs-toggle="dropdown" data-bs-offset="0,14" aria-expanded="false">
                Recursos <i className="bi bi-chevron-down" aria-hidden="true" />
              </button>
              <ul className="dropdown-menu">
                {resources.map(([label, href]) => (
                  <li key={href}><a className="dropdown-item" href={href}>{label}</a></li>
                ))}
              </ul>
            </li>
            {links.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
          </ul>
          <Button className="d-none d-lg-inline-flex">Quero o Til</Button>
          <button
            type="button"
            className="nav-toggle d-lg-none"
            data-bs-toggle="offcanvas"
            data-bs-target="#menu"
            aria-controls="menu"
            aria-label="Abrir menu"
          >
            <i className="bi bi-list" aria-hidden="true" />
          </button>
        </nav>
      </div>

      <div className="offcanvas offcanvas-end" tabIndex="-1" id="menu" aria-label="Menu" data-lenis-prevent>
        <div className="offcanvas-header">
          <Logo />
          <button type="button" className="nav-toggle" data-bs-dismiss="offcanvas" aria-label="Fechar menu">
            <i className="bi bi-x-lg" aria-hidden="true" />
          </button>
        </div>
        <ul className="offcanvas-body">
          {[...resources, ...links, ['Quero o Til', '#lista']].map(([label, href]) => (
            <li key={href}><a href={href} data-bs-dismiss="offcanvas" onClick={() => setTimeout(() => document.querySelector(href)?.scrollIntoView(), 320)}>{label}</a></li>
          ))}
        </ul>
      </div>
    </header>
  )
}
