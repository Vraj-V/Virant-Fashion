import { Link } from 'react-router-dom'
import SectionHeading from '../common/SectionHeading.jsx'
import CropImage from '../common/CropImage.jsx'
import { CATEGORY_OVERLAY, MENSWEAR } from '../../data/home.js'

export default function Menswear() {
  /*
    Components:
    - SectionHeading: Displays the section title with an underline.
    - CropImage: Displays an image with a specified crop area.
    - Link: Used for navigation to the menswear page.
    
    Data:
    - MENSWEAR: An array of objects containing the title, image, and crop information for each menswear item.
    - CATEGORY_OVERLAY: An object containing the image and crop information for the overlay on each menswear item.
    
    Created By: Vraj
    Created On: 2024-06-15
    Updated By: Vraj
    Updated On: 2024-06-15
  */
  return (
    <section className="h-[1294px] mb-[20px] pt-[67px]">
      <SectionHeading
        title="MENSWEAR"
        underline="underline-menswear.svg"
        underlineWidth={340.945}
        align="center"
      />

      <div className="mt-[66.67px] flex justify-center gap-[55px]">
        {MENSWEAR.map(({ title, image, crop }) => (
          <article key={title} className="relative h-[1030px] w-[830px] flex-none">
            <div className="absolute top-0 left-0 h-[976px] w-[830px] overflow-hidden">
              <CropImage src={image} crop={crop} />
              <div className="absolute top-[535px] left-0 h-[440.74px] w-[830px]">
                <CropImage src={CATEGORY_OVERLAY.image} crop={CATEGORY_OVERLAY.crop} />
              </div>
            </div>
            <h3 className="absolute top-[826px] right-0 left-0 text-center font-abhaya text-[55px] leading-[65px] font-bold text-white">{title}</h3>
            <Link className="cta-button absolute top-[925px] left-[249.5px] flex h-[105px] w-[331px] items-center justify-center rounded-[24px] bg-maroon font-abhaya text-[42px] leading-[50px] font-bold text-white" data-button-motion to="/men">
              Shop Deals
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
