import { asset } from '../../assets'

export default function Hero() {
  /*
    Components:
    - img: Displays the hero image for the home page.
    
    Data:
    - asset: A utility function to retrieve the correct asset path for images.
    
    Created By: Vraj
    Created On: 2024-06-15
    Updated By: Vraj
    Updated On: 2024-06-15
  */
  return (
    <section className="mb-[2px] h-[767px]" aria-label="End of season sale" data-no-hover-animation>
      <img className="h-full w-full object-cover" src={asset('hero.png')} alt="End of season sale preview, up to 50% off plus extra 10% off" />
    </section>
  )
}
