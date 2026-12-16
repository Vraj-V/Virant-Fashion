import { useEffect, useRef, useState } from 'react'
import { animate } from 'animejs'
import { asset } from '../../assets'

export default function PageLoadIntro() {
  const [visible, setVisible] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const overlayRef = useRef(null)
  const logoRef = useRef(null)

  useEffect(() => {
    if (!visible || !overlayRef.current || !logoRef.current) return undefined

    let active = true
    const logoAnimation = animate(logoRef.current, {
      opacity: 1,
      scale: 1,
      duration: 800,
      ease: 'outBack',
    })
    const overlayAnimation = animate(overlayRef.current, {
      opacity: 0,
      duration: 450,
      delay: 1250,
      ease: 'inQuad',
      onComplete: () => {
        if (active) setVisible(false)
      },
    })

    return () => {
      active = false
      logoAnimation.pause()
      overlayAnimation.pause()
    }
  }, [visible])

  if (!visible) return null

  return (
    <div ref={overlayRef} className="page-load-intro" role="status" aria-label="Loading Vibrant Fashions">
      <img ref={logoRef} src={asset('logo.png')} alt="Vibrant Fashions" />
    </div>
  )
}
