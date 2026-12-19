import { useState } from 'react'
import useCaptions from '../hooks/useCaptions'

const callLines = [
  { who: 'Marina', text: 'Oi, pai! Consegue falar agora?' },
  { who: 'Você', text: 'Consigo, filha. Tô lendo tudo aqui.' },
  { who: 'Marina', text: 'O almoço de domingo mudou pra uma hora.' },
  { who: 'Marina', text: 'E a tia Célia vai levar o pudim!' },
]
const replyLines = [{ text: 'Tô sem voz hoje, mas pode falar que eu leio tudo.' }]

function Captions({ active }) {
  const lines = useCaptions(callLines, { active })
  return (
    <div className="screen-captions">
      {lines.map((line, i) => line.shown && (
        <p key={i} className={line.who === 'Você' ? 'is-me' : ''}>
          <small>{line.who}</small>
          {line.shown}
          {!line.done && <span className="caret" />}
        </p>
      ))}
    </div>
  )
}

function NumberChoice() {
  const [choice, setChoice] = useState('meu')
  const options = [
    ['meu', 'Manter o meu', '(27) 9 ••••-••21'],
    ['novo', 'Criar um número novo', 'Com o DDD que você escolher'],
  ]
  return (
    <fieldset className="screen-options">
      <legend>Qual número vai usar o Til?</legend>
      {options.map(([id, title, text]) => (
        <label key={id}>
          <input type="radio" name="numero" checked={choice === id} onChange={() => setChoice(id)} />
          <span><b>{title}</b>{text}</span>
        </label>
      ))}
    </fieldset>
  )
}

function Reply({ active }) {
  const [line] = useCaptions(replyLines, { active, speed: 260 })
  return (
    <div className="screen-reply">
      <p className="screen-bubble"><small>Marina</small>Pai, tá tudo bem? Sua voz sumiu.</p>
      <div className="screen-input">
        <span>{line.shown || 'Escreva para falar'}{!line.done && <span className="caret" />}</span>
        <i className="bi bi-volume-up-fill" aria-hidden="true" />
      </div>
      <div className="screen-keys" aria-hidden="true">
        {['qwertyuiop', 'asdfghjklç', 'zxcvbnm'].map((row) => (
          <div key={row}>{[...row].map((key) => <span key={key}>{key}</span>)}</div>
        ))}
      </div>
    </div>
  )
}

const themes = [
  ['claro', 'Claro', '#fff', '#1b1512'],
  ['escuro', 'Escuro', '#1b1512', '#fff'],
  ['laranja', 'Laranja', '#ff8c29', '#1b1512'],
]

function Style() {
  const [size, setSize] = useState(20)
  const [theme, setTheme] = useState('claro')
  const [, , background, color] = themes.find(([id]) => id === theme)

  return (
    <div className="screen-style">
      <p style={{ fontSize: size, background, color }}>O almoço de domingo mudou pra uma hora.</p>
      <label>
        Tamanho da letra
        <input type="range" min="14" max="30" value={size} onChange={(e) => setSize(Number(e.target.value))} />
      </label>
      <div role="group" aria-label="Cor da legenda">
        {themes.map(([id, label, bg]) => (
          <button key={id} type="button" aria-pressed={theme === id} onClick={() => setTheme(id)}>
            <span style={{ background: bg }} />{label}
          </button>
        ))}
      </div>
    </div>
  )
}

const savedCalls = [
  ['Marina', 'Almoço de domingo', 'Hoje'],
  ['Dr. Paulo', 'Retorno em 30 dias', 'Ontem'],
  ['Banco', 'Cartão novo a caminho', 'Terça'],
  ['Bia', 'Chegou bem em Curitiba', 'Segunda'],
]

function Saved() {
  return (
    <div className="screen-saved">
      <p><i className="bi bi-lock-fill" aria-hidden="true" /> Só neste aparelho</p>
      <ul>
        {savedCalls.map(([who, text, day]) => (
          <li key={who}><span><b>{who}</b>{text}</span><small>{day}</small></li>
        ))}
      </ul>
    </div>
  )
}

const controls = [['bi-mic-mute', 'Mudo'], ['bi-grid-3x3-gap', 'Teclas'], ['bi-volume-up', 'Viva-voz'], ['bi-badge-cc', 'Legenda']]
const screens = { legenda: Captions, numero: NumberChoice, resposta: Reply, ajuste: Style, salvas: Saved }

export default function Phone({ screen, active }) {
  const Screen = screens[screen]
  const inCall = screen === 'legenda' || screen === 'resposta'

  return (
    <div className="phone">
      <div className="phone-screen">
        <div className="phone-top">
          {inCall ? (
            <>
              <span><b>Marina</b>04:12</span>
              <span className="phone-hang"><i className="bi bi-telephone-x-fill" aria-hidden="true" /></span>
            </>
          ) : (
            <span><b>{{ numero: 'Seu número', ajuste: 'Legenda', salvas: 'Conversas salvas' }[screen]}</b></span>
          )}
        </div>
        <div className="phone-body" key={screen}><Screen active={active} /></div>
        <div className="phone-controls" aria-hidden="true">
          {controls.map(([icon, label]) => (
            <span key={label} className={label === 'Legenda' ? 'is-on' : ''}><i className={`bi ${icon}`} />{label}</span>
          ))}
        </div>
      </div>
    </div>
  )
}
