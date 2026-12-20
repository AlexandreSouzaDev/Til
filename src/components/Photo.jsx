import { useEffect, useRef, useState } from 'react'

const MAX_RETRIES = 4

export default function Photo({ src, mobileSrc, alt, ...props }) {
  const [attempt, setAttempt] = useState(0)
  const timer = useRef(null)
  const url = (path) => (attempt ? `${path}?r=${attempt}` : path)

  useEffect(() => () => clearTimeout(timer.current), [])

  const retry = () => {
    if (attempt >= MAX_RETRIES) return
    timer.current = setTimeout(() => setAttempt(attempt + 1), 1200 * (attempt + 1))
  }

  return (
    <picture>
      {mobileSrc && <source media="(max-width: 767.98px)" srcSet={url(mobileSrc)} />}
      <img src={url(src)} alt={alt} onError={retry} {...props} />
    </picture>
  )
}
