import { asset } from '../../assets'
import { FEATURES } from '../../data/home.js'

export default function Features() {
  /*
    Components:
    - img: Displays the icon for each feature.
    
    Data:
    - FEATURES: An array of objects containing the title, text, icon, and layout information for each feature.
    
    Created By: Vraj
    Created On: 2024-06-15
    Updated By: Vraj
    Updated On: 2024-06-15
  */
  return (
    <section className="mb-[47px] flex h-[367px] gap-[98px] pt-[61px] pl-[40px]">
      {FEATURES.map(({ title, text, icon, iconBox, inner }) => (
        <article key={title} data-hover-animation="lift" className="relative h-[245px] w-[385.693px] flex-none overflow-hidden rounded-[12.129px] bg-white/[0.17] text-center text-black shadow-[0_0_20px_rgba(0,0,0,0.25)]">
          <div
            className="absolute overflow-hidden"
            style={{ left: iconBox.left, top: iconBox.top, width: iconBox.w, height: iconBox.h }}
          >
            {inner ? (
              <div className="absolute" style={{ inset: inner.frame }}>
                <img
                  className="absolute max-w-none"
                  src={asset(icon)}
                  alt=""
                  style={{
                    left: `-${inner.bleed.l}%`,
                    top: `-${inner.bleed.t}%`,
                    width: `${100 + inner.bleed.l + inner.bleed.r}%`,
                    height: `${100 + inner.bleed.t + inner.bleed.b}%`,
                  }}
                />
              </div>
            ) : (
              <img className="h-full w-full" src={asset(icon)} alt="" />
            )}
          </div>
          <h3 className="absolute top-[112.37px] right-0 left-0 font-baskerville text-[29.109px] leading-[36px] font-bold">{title}</h3>
          <p className="absolute top-[166.16px] right-[35.17px] left-[35.17px] font-baskerville text-[21.832px] leading-[28.5px] font-normal">{text}</p>
        </article>
      ))}
    </section>
  )
}
