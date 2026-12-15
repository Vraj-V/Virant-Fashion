import { useState } from 'react'
import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading.jsx'
import CropImage from '../common/CropImage.jsx'
import { asset } from '../../assets'
import { CATEGORIES, CATEGORY_OVERLAY } from '../../data/home.js'

const CARD_WIDTH = 516
const CARD_GAP = 60
const VISIBLE = 3 // fully visible cards at 1920px
const MAX_INDEX = CATEGORIES.length - VISIBLE

export default function ShopByCategory() {
  const [index, setIndex] = useState(0)

  return (
    <section className="h-[927px] pt-[76px] pl-[40px]">
      <div className="flex items-start justify-between pr-[75px]">
        <SectionHeading
          title="SHOP BY CATEGORY"
          underline="underline-category.svg"
          underlineWidth={477.162}
          bleedX={0.34}
        />
        <div className="mt-[15px] flex gap-[23px]">
          <button
            type="button"
            className="h-[54px] w-[54px] cursor-pointer border-0 bg-transparent p-0 disabled:cursor-default disabled:opacity-50"
            onClick={() => setIndex((i) => Math.max(0, i - 1))}
            disabled={index === 0}
            aria-label="Previous categories"
          >
            <img className="h-full w-full scale-x-[-1]" src={asset('arrow-prev.svg')} alt="" />
          </button>
          <button
            type="button"
            className="h-[54px] w-[54px] cursor-pointer border-0 bg-transparent p-0 disabled:cursor-default disabled:opacity-50"
            onClick={() => setIndex((i) => Math.min(MAX_INDEX, i + 1))}
            disabled={index === MAX_INDEX}
            aria-label="Next categories"
          >
            <img className="h-full w-full" src={asset('arrow-next.svg')} alt="" />
          </button>
        </div>
      </div>

      <div className="mt-[62.67px] overflow-hidden">
        <div
          className="flex gap-[60px] transition-transform duration-[400ms] [transition-timing-function:ease]"
          style={{ transform: `translateX(-${index * (CARD_WIDTH + CARD_GAP)}px)` }}
        >
          {CATEGORIES.map(({ title, image, to }) => (
            <Link key={title} to={to} className="relative h-[699px] w-[516px] flex-none">
              <img className="h-[697px] w-[516px] object-cover" src={asset(image)} alt="" />
              <div className="absolute top-[425px] left-0 h-[274px] w-[516px]">
                <CropImage src={CATEGORY_OVERLAY.image} crop={CATEGORY_OVERLAY.crop} />
              </div>
              <span className="absolute top-[604px] right-0 left-0 text-center font-baskerville text-[44px] leading-[55px] font-bold text-white">{title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
