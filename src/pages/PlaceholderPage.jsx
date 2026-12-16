import { Link } from 'react-router-dom'

export default function PlaceholderPage({ title }) {
  return (
    <section className="flex flex-col items-center gap-[24px] px-[40px] py-[160px] text-center">
      <h1 className="font-abhaya text-[66.144px] leading-[78px] font-bold text-maroon">{title}</h1>
      <p className="font-baskerville text-[21.832px] leading-[28.5px] font-normal">This page is not part of the Home page scope yet.</p>
      <Link className="cta-button bg-maroon-dark px-[48px] py-[18px] font-baskerville text-[21.264px] leading-[22.515px] font-bold text-white" data-button-motion to="/">
        Back to Home
      </Link>
    </section>
  )
}
