import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { animate } from 'animejs'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import PageLoadIntro from './PageLoadIntro.jsx'
import InteractionAnimations from './InteractionAnimations.jsx'

const DESIGN_WIDTH = 1920

// The design is a 1920px canvas. On narrower screens the whole page is scaled
// down proportionally so every padding, gap and font size keeps its Figma ratio.
export default function Layout() {
  const pageRef = useRef(null)
  const routeContentRef = useRef(null)
  const { pathname } = useLocation()

  useEffect(() => {
    const apply = () => {
      const scale = Math.min(1, document.documentElement.clientWidth / DESIGN_WIDTH)
      if (pageRef.current) pageRef.current.style.zoom = String(scale)
    }
    apply()
    window.addEventListener('resize', apply)
    return () => window.removeEventListener('resize', apply)
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  useEffect(() => {
    const routeContent = routeContentRef.current
    if (!routeContent || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    const animation = animate(routeContent, {
      opacity: [0, 1],
      y: [18, 0],
      duration: 480,
      ease: 'outCubic',
    })

    return () => animation.pause()
  }, [pathname])

  return (
    <div ref={pageRef} className="mx-auto w-[var(--design-width)] overflow-x-clip">
      <PageLoadIntro />
      <InteractionAnimations />
      <div className="h-[155px]">
        <Header />
      </div>
      <main>
        <div key={pathname} ref={routeContentRef}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
