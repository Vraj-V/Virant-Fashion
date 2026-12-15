import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading.jsx'
import { asset } from '../../assets'
import { KIDS_ITEMS } from '../../data/home.js'

export default function KidsCollection() {
  return (
    <section className="mb-[46px] flex h-[768px] items-center overflow-hidden bg-maroon/[0.05] py-[85px] pl-[45px]">
      <div className="mr-[47px] w-[375px] flex-none">
        <SectionHeading
          title="Kids' Collection"
          underline="underline-kids.svg"
          underlineWidth={313.285}
          bleedY={1.38}
          bleedX={0.44}
          variant="md"
        />
        <p className="mt-[34px] whitespace-nowrap font-jost text-[26.55px] leading-[38px] font-semibold text-black">Traditional Charm, Playful Style</p>
        <Link className="mt-[34px] flex h-[69px] w-[246px] items-center justify-center rounded-[10px] bg-maroon font-jost text-[29.74px] leading-[43px] font-semibold whitespace-nowrap text-white" to="/kids">
          Explore Now →
        </Link>
      </div>

      <div className="flex min-w-0 flex-1 gap-[32px] overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {KIDS_ITEMS.map(({ title, image }) => (
          <Link key={title} to="/kids" className="w-[401px] flex-none">
            <img className="h-[530px] w-[401px] rounded-[28px] object-cover" src={asset(image)} alt="" />
            <span className="mt-[23px] block text-center font-abhaya text-[38px] leading-[45px] font-bold text-black">{title}</span>
          </Link>
        ))}
      </div>
    </section>
  )
}
