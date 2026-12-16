import { Link } from 'react-router-dom'
import Underline from '../common/Underline.jsx'
import { asset } from '../../assets'
import { QUICK_LINKS, SERVICE_LINKS, SOCIALS } from '../../data/site.js'

function LinkList({ links }) {
  return (
    <ul className="mt-[34.2px] flex list-none flex-col gap-[15.68px] p-0">
      {links.map(({ label, to }) => (
        <li key={label}>
          <Link to={to} className="footer-text-link flex h-[31px] items-start whitespace-nowrap font-jost text-[21.208px] leading-[31px] font-medium text-white">
            <img className="mt-[7.7px] mr-[7.54px] h-[15.082px] w-[16.59px] object-cover" src={asset('footer-chevron.png')} alt="" />
            <span>{label}</span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default function Footer() {
  return (
    <footer>
      <div className="flex h-[157px] items-start pl-[47.3px]">
        <div className="flex flex-none items-center gap-[11.64px]">
          <div className="relative h-[81.481px] w-[81.481px] flex-none overflow-hidden">
            <div className="absolute inset-[12.5%_12.5%_18.75%]">
              <img className="absolute top-[-3.9%] left-[-3.57%] h-[107.8%] w-[107.14%] max-w-none" src={asset('envelope.svg')} alt="" />
            </div>
          </div>
          <div className="flex flex-col gap-[5.82px] whitespace-nowrap">
            <h2 className="font-lexend text-[34.921px] leading-[1.5] font-bold text-maroon-dark">Stay Stylish With Fashion Updates</h2>
            <p className="font-jost text-[20.37px] leading-[1.5] font-semibold text-black">
              Subscribe for new arrivals, seasonal styling tips &amp; exclusive
              <br />
              {' '}fashion deals!
            </p>
          </div>
        </div>

        <div className="mt-[21.63px] ml-[134.7px] flex items-center gap-[34.921px]">
          <form className="relative h-[76.56px] w-[682.706px]" onSubmit={(e) => e.preventDefault()}>
            <input
              className="absolute top-[0.41px] left-0 h-[75.74px] w-[669.312px] rounded-[66.931px] border-0 bg-maroon-deep px-[34.921px] py-[20.37px] font-jost text-[23.28px] leading-[34.92px] font-semibold text-white outline-none placeholder:text-white placeholder:opacity-100"
              type="email"
              name="email"
              placeholder="Your email address"
              aria-label="Your email address"
            />
            <button className="cta-button absolute top-0 left-[449.3px] h-[76.56px] w-[233.402px] cursor-pointer rounded-[62.566px] border-0 bg-white px-[58.201px] py-[23.28px] font-lexend text-[23.28px] leading-[29.101px] font-bold text-maroon-dark shadow-[0_2px_2.5px_rgba(0,0,0,0.25)]" data-button-motion type="submit">
              Subscribe
            </button>
          </form>
          <div className="flex gap-[11.64px]">
            {SOCIALS.map(({ name, icon }) => (
              <a key={name} className="social-icon-link" href="#" aria-label={name} onClick={(e) => e.preventDefault()}>
                <img className="h-[58.201px] w-[58.201px]" src={asset(icon)} alt="" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="relative grid h-[601px] grid-cols-[545.06px_400.58px_433.71px_447.5px] items-start bg-maroon-deep pt-[65.18px] pl-[57px] text-white">
        <div>
          <img className="h-[115.871px] w-[322.359px] object-cover" src={asset('footer-logo.png')} alt="Vibrant Fashions" />
          <p className="mt-[38.95px] ml-[27.57px] flex h-[185.573px] w-[419.926px] items-center font-jost text-[20.381px] leading-[31.954px] font-semibold">
            Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum
            has been the industry's standard dummy text ever since the 1500s.
          </p>
        </div>

        <div>
          <h3 className="text-center font-abhaya text-[33.179px] leading-[39px] font-bold text-white" style={{ width: 163 }}>Quick Links</h3>
          <Underline className="mt-[5.27px]" src="footer-underline-quick.svg" width={124.069} bleedY={1.59} bleedX={1.28} />
          <LinkList links={QUICK_LINKS} />
        </div>

        <div>
          <h3 className="text-center font-abhaya text-[33.179px] leading-[39px] font-bold text-white" style={{ width: 242 }}>Customer Service</h3>
          <Underline className="mt-[5.54px]" src="footer-underline-service.svg" width={124.069} bleedY={1.59} bleedX={1.28} />
          <LinkList links={SERVICE_LINKS} />
        </div>

        <div>
          <h3 className="mt-[-3px] text-center font-abhaya text-[33.179px] leading-[39px] font-bold text-white" style={{ width: 153 }}>Contact US</h3>
          <Underline className="mt-[8.98px]" src="footer-underline-contact.svg" width={124.069} bleedY={1.59} bleedX={1.28} />
          <ul className="mt-[34.2px] list-none p-0 [&_strong]:font-semibold">
            <li className="relative pl-[40.29px] font-jost text-[21.208px] leading-[31px] font-medium capitalize">
              <img className="absolute top-[4.52px] left-0 h-[27.147px] w-[27.147px] object-contain" src={asset('icon-location.png')} alt="" />
              <p className="w-[407.2px]">
                <strong>Address:</strong>
                <br />
                928, Iconic Shyamal, Shyamal Cross
                <br />
                Road, Shyamal Ahmedabad - 380015
              </p>
            </li>
            <li className="relative mt-[27.32px] pl-[40.29px] font-jost text-[21.208px] leading-[31px] font-medium capitalize">
              <img className="absolute top-[6.04px] left-[1.5px] h-[24.13px] w-[24.13px] object-contain" src={asset('icon-phone.png')} alt="" />
              <p>
                <strong>Mobile:</strong>
                <br />
                <a className="text-inherit" href="tel:+9197247813373">+91 97247 813373</a>
              </p>
            </li>
            <li className="relative mt-[34.53px] pl-[40.29px] font-jost text-[21.208px] leading-[31px] font-medium">
              <img className="absolute top-[6.04px] left-[1.5px] h-[24.13px] w-[24.13px] object-contain" src={asset('icon-email.png')} alt="" />
              <p>
                <strong>Email:</strong>
                <br />
                <a className="text-inherit" href="mailto:info@mayurwebtech.com">info@mayurwebtech.com</a>
              </p>
            </li>
          </ul>
        </div>

        <img className="absolute top-[494px] left-[60px] h-[2px] w-[1820px]" src={asset('footer-line.svg')} alt="" />
        <p className="absolute top-[533px] left-[768px] whitespace-nowrap font-abhaya text-[20px] leading-[24px] font-bold capitalize">Copyright © 2025 mayur web technology pvt.ltd</p>
      </div>
    </footer>
  )
}
