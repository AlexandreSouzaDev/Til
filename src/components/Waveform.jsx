import { useEffect, useRef } from 'react'
import useInView from '../hooks/useInView'
import { useMotion } from '../lib/motion'

const envelope = (x, t) =>
  Math.abs(
    Math.sin(x * 3.1 + t * 0.6) * 0.5 +
    Math.sin(x * 7.3 - t * 0.9) * 0.3 +
    Math.sin(x * 17 + t * 1.7) * 0.2,
  )

const painters = {
  bars(ctx, w, h, t) {
    ctx.strokeStyle = 'rgba(255,255,255,.2)'
    ctx.lineWidth = 1
    ctx.beginPath()
    for (let px = 3; px < w; px += 6) {
      const size = (0.08 + envelope(px / w * 2.2, t) * 0.92) * h * 0.46
      ctx.moveTo(px + 0.5, h / 2 - size)
      ctx.lineTo(px + 0.5, h / 2 + size)
    }
    ctx.stroke()
  },
  curve(ctx, w, h, t) {
    ctx.strokeStyle = 'rgba(255,255,255,.6)'
    ctx.lineWidth = 1.5
    ctx.beginPath()
    for (let px = 0; px <= w; px += 4) {
      const x = px / w
      const y = h / 2 + Math.sin(x * 5.4 + t * 0.45) * h * 0.2 * (0.35 + x * 0.65)
      px ? ctx.lineTo(px, y) : ctx.moveTo(px, y)
    }
    ctx.stroke()
  },
}

export default function Waveform({ shape }) {
  const canvas = useRef(null)
  const inView = useInView(canvas)
  const motion = useMotion()

  useEffect(() => {
    const node = canvas.current
    const ctx = node.getContext('2d')
    let frame
    let last = 2

    const draw = (time) => {
      const { clientWidth: w, clientHeight: h } = node
      ctx.clearRect(0, 0, w, h)
      painters[shape](ctx, w, h, time)
    }
    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio, 2)
      node.width = node.clientWidth * ratio
      node.height = node.clientHeight * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      draw(last)
    }
    const loop = (now) => {
      last = now / 1000
      draw(last)
      frame = requestAnimationFrame(loop)
    }

    const observer = new ResizeObserver(resize)
    observer.observe(node)
    if (inView && motion) frame = requestAnimationFrame(loop)

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [shape, inView, motion])

  return <canvas ref={canvas} className="waveform" aria-hidden="true" />
}
