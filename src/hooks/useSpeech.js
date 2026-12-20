import { useCallback, useEffect, useRef, useState } from 'react'

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition

const MESSAGES = {
  unsupported: 'Este navegador não reconhece voz. No Chrome e no Edge funciona.',
  'not-allowed': 'O microfone está bloqueado. Libere o acesso nas permissões do site e tente de novo.',
  'audio-capture': 'Nenhum microfone encontrado. Conecte um e tente de novo.',
  network: 'O reconhecimento precisa de internet. Confira a conexão e tente de novo.',
}

export default function useSpeech(lang = 'pt-BR') {
  const recognition = useRef(null)
  const pending = useRef('')
  const [listening, setListening] = useState(false)
  const [lines, setLines] = useState([])
  const [interim, setInterim] = useState('')
  const [error, setError] = useState('')

  const stop = useCallback(() => {
    recognition.current?.stop()
    setListening(false)
  }, [])

  const start = useCallback(() => {
    setError('')
    if (!Recognition) {
      setError(MESSAGES.unsupported)
      return
    }

    const instance = new Recognition()
    instance.lang = lang
    instance.continuous = true
    instance.interimResults = true

    instance.onresult = ({ results, resultIndex }) => {
      let partial = ''
      for (let i = resultIndex; i < results.length; i++) {
        const text = results[i][0].transcript.trim()
        if (results[i].isFinal) setLines((prev) => [...prev, text].slice(-5))
        else partial += text
      }
      pending.current = partial
      setInterim(partial)
    }
    instance.onerror = ({ error: code }) => {
      if (code === 'no-speech' || code === 'aborted') return
      setError(MESSAGES[code] ?? MESSAGES['not-allowed'])
    }
    instance.onend = () => {
      const rest = pending.current
      pending.current = ''
      if (rest) setLines((prev) => [...prev, rest].slice(-5))
      setListening(false)
      setInterim('')
    }

    recognition.current = instance
    try {
      instance.start()
      setLines([])
      setListening(true)
    } catch {
      setError(MESSAGES['not-allowed'])
    }
  }, [lang])

  useEffect(() => () => recognition.current?.abort(), [])

  return { listening, lines, interim, error, start, stop }
}
