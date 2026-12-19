import { useId } from 'react'

export function Mark({ className = '' }) {
  const id = useId()

  return (
    <svg className={`mark ${className}`} viewBox="0 0 100 70" aria-hidden="true">
      <clipPath id={id}>
        <path d="M0 0h9v70H0zM14 0h9v70h-9zM28 0h9v70h-9zM42 0h58v70H42z" />
      </clipPath>
      <path clipPath={`url(#${id})`} d="M-8 52C10 10 34 12 50 34s38 22 60-8" fill="none" stroke="currentColor" strokeWidth="22" />
    </svg>
  )
}

export default function Logo() {
  return (
    <a className="logo" href="#inicio" aria-label="Til, início">
      <Mark />
      <span>Til</span>
    </a>
  )
}
