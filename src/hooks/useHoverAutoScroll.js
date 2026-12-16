import { useCallback, useEffect, useRef } from 'react'
import { animate } from 'animejs'

export default function useHoverAutoScroll() {
  const scrollRef = useRef(null)
  const progressRef = useRef({ value: 0 })
  const animationRef = useRef(null)

  const startScroll = useCallback(() => {
    const element = scrollRef.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const end = element.scrollWidth - element.clientWidth
    if (end <= element.scrollLeft + 1) return

    animationRef.current?.pause()
    progressRef.current.value = element.scrollLeft
    animationRef.current = animate(progressRef.current, {
      value: end,
      duration: Math.max(1200, Math.min(3600, (end - element.scrollLeft) * 6)),
      ease: 'linear',
      onUpdate: () => {
        if (scrollRef.current) scrollRef.current.scrollLeft = progressRef.current.value
      },
    })
  }, [])

  const pauseScroll = useCallback(() => {
    animationRef.current?.pause()
  }, [])

  useEffect(() => () => animationRef.current?.pause(), [])

  return {
    scrollRef,
    onPointerEnter: startScroll,
    onPointerLeave: pauseScroll,
  }
}
