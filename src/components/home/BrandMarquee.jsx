import { asset } from '../../assets'
import { BRAND_LOGOS } from '../../data/home.js'

// Three copies of the logo set so the loop never shows a gap at 1920px.
const COPIES = [0, 1, 2]

export default function BrandMarquee() {
  return (
    <section className="mb-[137px] h-[59px] overflow-hidden" aria-label="Our brand partners">
      <div className="ml-[-26px] flex w-max animate-[marquee_40s_linear_infinite] gap-[43.32px] motion-reduce:animate-none">
        {COPIES.map((copy) => (
          <div key={copy} className="flex flex-none gap-[97.3px]" aria-hidden={copy > 0 ? 'true' : undefined}>
            {BRAND_LOGOS.map(({ file, width }) => (
              <img key={file} className="h-[58.498px]" src={asset(file)} alt="" style={{ width }} />
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}
