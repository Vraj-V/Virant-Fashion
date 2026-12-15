import { Link } from 'react-router-dom'
import { asset } from '../../assets'
import { PROMO_BANNER } from '../../data/home.js'

// The "SHOP NOW" button is part of the banner picture, so a transparent link
// is placed exactly over it (position in % of the 1920 x 745 banner).
export default function PromoBanner({ banner = PROMO_BANNER }) {
  /*
    Components:
    - Link: Used for navigation to the promo page.
    - img: Displays the promo banner image.
    
    Data:
    - PROMO_BANNER: An object containing the image, alt text, and call-to-action information for the promo banner.
    
    Created By: Vraj
    Created On: 2024-06-15
    Updated By: Vraj
    Updated On: 2024-06-15
  */
  const { image, alt, cta } = banner

  return (
    <section className="relative mb-[118px] h-[745px] overflow-hidden" aria-label="Trendy vacation wear">
      <div className="absolute top-0 left-[-21px] h-[745px] w-[1941px] overflow-hidden">
        <img
          className="absolute top-[0.97%] left-[-36.06%] h-full w-[149.8%] max-w-none"
          src={asset(image)}
          alt={alt}
        />
      </div>

      <Link
        to={cta.to}
        className="absolute block cursor-pointer transition-colors duration-200 hover:bg-white/[0.12] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-white focus-visible:outline-offset-4"
        aria-label={cta.label}
        style={{
          left: `${cta.box.left}%`,
          top: `${cta.box.top}%`,
          width: `${cta.box.width}%`,
          height: `${cta.box.height}%`,
        }}
      />
    </section>
  )
}