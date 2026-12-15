import { asset } from '../../assets'

export default function Hero() {
  return (
    <section className="mb-[2px] h-[767px]" aria-label="End of season sale">
      <img className="h-full w-full object-cover" src={asset('hero.png')} alt="End of season sale preview, up to 50% off plus extra 10% off" />
    </section>
  )
}
