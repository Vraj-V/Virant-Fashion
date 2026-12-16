import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { asset } from '../../assets'
import { HEADER_LINKS } from '../../data/site.js'

const HEADER_HEIGHT = 155
const SCROLL_THRESHOLD = 8

function NavItem({ label, to, dropdown }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={`site-nav-link${dropdown ? ' site-nav-link-dropdown' : ''} relative whitespace-nowrap font-abhaya text-[31.054px] leading-[37px] font-normal text-black${dropdown ? ' block h-[56px] w-[100px] text-center' : ''}`}
    >
      <span>{label}</span>
      {dropdown && (
        <span className="absolute top-[30px] left-0 flex h-[26px] w-[100px] items-start" aria-hidden="true">
          <img className="mt-[11.5px] h-[1.5px] w-[34px] flex-none" src={asset('header-line.svg')} alt="" />
          <img className="mr-[4px] ml-[2px] h-[26px] w-[26px] flex-none object-cover" src={asset('nav-chevron.png')} alt="" />
          <img className="mt-[11.5px] h-[1.5px] w-[34px] flex-none" src={asset('header-line.svg')} alt="" />
        </span>
      )}
    </NavLink>
  )
}

export default function Header() {
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let previousScrollY = window.scrollY

    const handleScroll = () => {
      const currentScrollY = window.scrollY
      const scrollDifference = currentScrollY - previousScrollY

      if (currentScrollY <= HEADER_HEIGHT) {
        setHidden(false)
      } else if (scrollDifference > SCROLL_THRESHOLD) {
        setHidden(true)
      } else if (scrollDifference < -SCROLL_THRESHOLD) {
        setHidden(false)
      }

      previousScrollY = currentScrollY
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header
      className={`site-header z-50 flex h-[155px] items-start bg-white px-0 pt-[21px] pr-[53px] pl-[68px] transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      <Link to="/" className="relative h-[122px] w-[268px] flex-none overflow-hidden" aria-label="Vibrant Fashions home">
        <img className="absolute top-[-62.36%] left-0 h-[219.1%] w-full max-w-none" src={asset('logo.png')} alt="Vibrant Fashions" />
      </Link>

      <nav className="mt-[42px] ml-[89px] flex items-start gap-[59px]" aria-label="Primary">
        {HEADER_LINKS.map((item) => (
          <NavItem key={item.label} {...item} />
        ))}
      </nav>

      <div className="mt-[34px] ml-auto flex h-[53.04px] items-center">
        <button className="header-icon-button h-[37.57px] w-[37.57px] cursor-pointer border-0 bg-transparent p-0" data-button-motion type="button" aria-label="Search">
          <img className="h-full w-full" src={asset('icon-search.svg')} alt="" />
        </button>
        <button className="header-icon-button relative ml-[29.83px] h-[39.44px] w-[39.44px] cursor-pointer border-0 bg-transparent p-0" data-button-motion type="button" aria-label="Wishlist">
          <img className="absolute top-[12.5%] left-[6.25%] h-[76.94%] w-[87.5%]" src={asset('icon-heart.svg')} alt="" />
        </button>
        <button className="header-icon-button ml-[43.52px] h-[39.44px] w-[39.44px] cursor-pointer border-0 bg-transparent p-0" data-button-motion type="button" aria-label="Cart">
          <img className="h-full w-full" src={asset('icon-cart.svg')} alt="" />
        </button>
        <div className="header-profile ml-[43.5px] flex items-center">
          <img className="h-[53.04px] w-[53.04px] rounded-full object-cover" src={asset('avatar.png')} alt="" />
          <span className="ml-[17.7px] whitespace-nowrap font-baskerville text-[24.479px] leading-[30px] font-normal text-gray-text">Anne Doe</span>
        </div>
      </div>
    </header>
  )
}
