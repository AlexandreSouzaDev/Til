export default function Button({ as: Tag = 'a', children, className = '', ...props }) {
  const target = Tag === 'a' ? { href: '#lista' } : {}

  return (
    <Tag className={`button ${className}`} aria-label={children} {...target} {...props}>
      <span className="button-text" aria-hidden="true">
        {[...children].map((letter, i) => (
          <span key={i} style={{ '--i': i }} data-letter={letter}>{letter}</span>
        ))}
      </span>
    </Tag>
  )
}
