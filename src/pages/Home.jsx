import Hero from '../components/home/Hero.jsx'
import Collections from '../components/home/Collections.jsx'
import ShopByCategory from '../components/home/ShopByCategory.jsx'
import Menswear from '../components/home/Menswear.jsx'
import KidsCollection from '../components/home/KidsCollection.jsx'
import Features from '../components/home/Features.jsx'
import PromoBanner from '../components/home/PromoBanner.jsx'
import BrandMarquee from '../components/home/BrandMarquee.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Collections />
      <ShopByCategory />
      <Menswear />
      <KidsCollection />
      <Features />
      <PromoBanner />
      <BrandMarquee />
    </>
  )
}
