import { useEffect } from 'react'
import { animate } from 'animejs'

function getAnimationTarget(element) {
  if (!(element instanceof Element)) return null

  const liftCard = element.closest('[data-hover-animation="lift"]')
  if (liftCard) return liftCard

  const button = element.closest('button, [data-button-motion]')
  if (button) return button

  const navLink = element.closest('.site-nav-link')
  if (navLink) return navLink

  const footerTextLink = element.closest('.footer-text-link')
  if (footerTextLink) return footerTextLink

  const link = element.closest('a')
  if (link) return link.querySelector('img') || link

  const image = element.closest('img')
  if (image) return image

  const card = element.closest('article')
  return card ? card.querySelector('img') || card : null
}

function isMarqueeImage(element) {
  return element instanceof HTMLImageElement && element.closest('[aria-label="Our brand partners"]')
}

function hasHoverAnimationDisabled(element) {
  return element instanceof Element && element.closest('[data-no-hover-animation]') !== null
}

export default function InteractionAnimations() {
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    const canAnimate = () => !reducedMotion.matches

    const handlePointerOver = (event) => {
      const target = getAnimationTarget(event.target)
      if (!target || isMarqueeImage(target) || hasHoverAnimationDisabled(target) || !canAnimate()) return
      if (target === getAnimationTarget(event.relatedTarget)) return

      if (target instanceof HTMLButtonElement || target.hasAttribute('data-button-motion')) return
      if (!(target instanceof HTMLImageElement) && !target.matches('[data-hover-animation="lift"]')) return

      const isLiftCard = target.matches('[data-hover-animation="lift"]')
      animate(target, {
        scale: isLiftCard ? 1.02 : 1.025,
        ...(isLiftCard ? { y: -6 } : {}),
        duration: 280,
        ease: 'outCubic',
      })
    }

    const handlePointerOut = (event) => {
      const target = getAnimationTarget(event.target)
      if (!target || isMarqueeImage(target) || hasHoverAnimationDisabled(target) || !canAnimate()) return
      if (target === getAnimationTarget(event.relatedTarget)) return

      if (target instanceof HTMLButtonElement || target.hasAttribute('data-button-motion')) return
      if (!(target instanceof HTMLImageElement) && !target.matches('[data-hover-animation="lift"]')) return

      animate(target, {
        scale: 1,
        ...(target.matches('[data-hover-animation="lift"]') ? { y: 0 } : {}),
        duration: 280,
        ease: 'outCubic',
      })
    }

    const handleClick = (event) => {
      const target = getAnimationTarget(event.target)
      if (!target || isMarqueeImage(target) || !canAnimate()) return

      const isButton = target instanceof HTMLButtonElement || target.hasAttribute('data-button-motion')
      const isImage = target instanceof HTMLImageElement
      const isLiftCard = target.matches('[data-hover-animation="lift"]')
      if (!isButton && !isImage && !isLiftCard) return

      animate(target, {
        scale: 0.96,
        duration: 100,
        ease: 'outQuad',
        onComplete: () => {
          const canKeepHoverScale = !isButton && !hasHoverAnimationDisabled(target) && target.matches(':hover')
          animate(target, {
            scale: canKeepHoverScale ? (isLiftCard ? 1.02 : 1.025) : 1,
            duration: 300,
            ease: 'outCubic',
          })
        },
      })
    }

    document.addEventListener('pointerover', handlePointerOver)
    document.addEventListener('pointerout', handlePointerOut)
    document.addEventListener('click', handleClick)

    return () => {
      document.removeEventListener('pointerover', handlePointerOver)
      document.removeEventListener('pointerout', handlePointerOut)
      document.removeEventListener('click', handleClick)
    }
  }, [])

  return null
}
