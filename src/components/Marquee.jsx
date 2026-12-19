export default function Marquee({ items, render, label, reverse = false, duration = 40, className = '' }) {
  return (
    <div className={`marquee ${reverse ? 'is-reverse' : ''} ${className}`} style={{ '--duration': `${duration}s` }}>
      {[0, 1, 2].map((copy) => (
        <ul key={copy} aria-hidden={copy > 0 || undefined} aria-label={copy ? undefined : label}>
          {items.map((item, i) => <li key={i}>{render(item)}</li>)}
        </ul>
      ))}
    </div>
  )
}
