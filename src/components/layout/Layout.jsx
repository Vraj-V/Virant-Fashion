import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './Header.jsx'
import Footer from './Footer.jsx'

const DESIGN_WIDTH = 1920

// The design is a 1920px canvas. On narrower screens the whole page is scaled
// down proportionally so every padding, gap and font size keeps its Figma ratio.
export default function Layout() {
  const pageRef = useRef(null)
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

  return (
    <div ref={pageRef} className="mx-auto w-[var(--design-width)] overflow-hidden">
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
