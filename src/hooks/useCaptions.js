import { useEffect, useMemo, useState } from 'react'
import { useMotion } from '../lib/motion'

export default function useCaptions(lines, { active = true, speed = 190, hold = 14 } = {}) {
  const motion = useMotion()
  const [step, setStep] = useState(0)
  const words = useMemo(() => lines.map((line) => line.text.split(' ')), [lines])
  const total = words.reduce((sum, list) => sum + list.length, 0)

  useEffect(() => {
    if (!active || !motion) return
    const id = setInterval(() => setStep((s) => (s >= total + hold ? 0 : s + 1)), speed)
    return () => clearInterval(id)
  }, [active, motion, speed, total, hold])

  let left = motion ? Math.min(step, total) : total

  return lines.map((line, i) => {
    const shown = Math.min(left, words[i].length)
    left -= shown
    return { ...line, shown: words[i].slice(0, shown).join(' '), done: shown === words[i].length }
  })
}
