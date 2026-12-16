import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading.jsx'
import CropImage from '../common/CropImage.jsx'
import { COLLECTIONS } from '../../data/home.js'

export default function Collections() {
  /*
    Components:
    - SectionHeading: Displays the section title with an underline.
    - CropImage: Displays an image with a specified crop area.
    - Link: Used for navigation to the collection pages.
    
    Data:
    - COLLECTIONS: An array of objects containing the title, description, link, image, and crop information for each collection.
    
    Created By: Vraj
    Created On: 2024-06-15
    Updated By: Vraj
    Updated On: 2024-06-15
  */
  return (
    <section className="h-[868px] mb-[4px] px-[40px] pt-[42px]">
      <SectionHeading title="OUR COLLECTIONS" underline="underline-collections.svg" underlineWidth={341.683} />

      <div className="mt-[68.67px] flex gap-[32px]">
        {COLLECTIONS.map(({ title, description, to, image, crop }) => (
          <article key={title} className="relative h-[633px] w-[592px] flex-none">
            <div className="absolute inset-0 overflow-hidden rounded-t-[25px]">
              <CropImage src={image} crop={crop} />
            </div>
            <div className="absolute top-[428px] left-[76px] flex h-[211px] w-[440px] flex-col items-center rounded-t-[25px] bg-white pt-[25px] text-center">
              <h3 className="font-baskerville text-[25.017px] leading-[31px] font-bold text-maroon-dark">{title}</h3>
              <p className="mt-[25.33px] whitespace-nowrap font-baskerville text-[16.261px] leading-[22.515px] font-normal text-black">
                {description[0]}
                <br />
                {description[1]}
              </p>

              <Link className="cta-button mt-[19.25px] flex h-[65.044px] w-[212.644px] items-center justify-center bg-maroon-dark font-baskerville text-[21.264px] leading-[22.515px] font-bold text-white" data-button-motion to={to}>
                SHOP NOW
              </Link>
              
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
