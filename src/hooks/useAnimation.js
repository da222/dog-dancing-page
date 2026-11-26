import { useCallback, useEffect, useState } from 'react'

export const DANCES = [
  { id: 'wiggle', label: '살랑살랑', emoji: '💃' },
  { id: 'jump', label: '점프점프', emoji: '🦘' },
  { id: 'spin', label: '빙글빙글', emoji: '🌀' },
  { id: 'groove', label: '그루브', emoji: '🕺' },
]

export const SPEEDS = [
  { value: 0.5, label: '느리게' },
  { value: 1, label: '보통' },
  { value: 1.75, label: '빠르게' },
]

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

export default function useAnimation() {
  // 움직임 줄이기 설정을 켠 사용자는 정지 상태로 시작한다
  const [isPlaying, setIsPlaying] = useState(() => !prefersReducedMotion())
  const [danceIndex, setDanceIndex] = useState(0)
  const [speedIndex, setSpeedIndex] = useState(1)
  const [treats, setTreats] = useState(0)

  const toggle = useCallback(() => setIsPlaying((p) => !p), [])
  const nextDance = useCallback(
    (step = 1) => setDanceIndex((i) => (i + step + DANCES.length) % DANCES.length),
    [],
  )
  const changeSpeed = useCallback(
    (step) => setSpeedIndex((i) => Math.min(SPEEDS.length - 1, Math.max(0, i + step))),
    [],
  )
  const giveTreat = useCallback(() => {
    setTreats((t) => t + 1)
    setIsPlaying(true)
  }, [])

  // 키보드 단축키: Space 재생/정지, ←/→ 춤 바꾸기, ↑/↓ 속도, T 간식
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target.tagName
      if (e.target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) return
      if (e.altKey || e.ctrlKey || e.metaKey) return
      // 버튼에 포커스가 있을 때 Space/Enter는 버튼 자체 동작에 맡긴다
      if (tag === 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) return

      switch (e.key) {
        case ' ':
          e.preventDefault()
          toggle()
          break
        case 'ArrowRight':
          e.preventDefault()
          nextDance(1)
          break
        case 'ArrowLeft':
          e.preventDefault()
          nextDance(-1)
          break
        case 'ArrowUp':
          e.preventDefault()
          changeSpeed(1)
          break
        case 'ArrowDown':
          e.preventDefault()
          changeSpeed(-1)
          break
        case 't':
        case 'T':
          giveTreat()
          break
        default:
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggle, nextDance, changeSpeed, giveTreat])

  return {
    isPlaying,
    toggle,
    dance: DANCES[danceIndex],
    danceIndex,
    setDanceIndex,
    nextDance,
    speed: SPEEDS[speedIndex],
    speedIndex,
    setSpeedIndex,
    changeSpeed,
    treats,
    giveTreat,
  }
}
