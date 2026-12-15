import Underline from './Underline.jsx'

// variant "lg": 66.144px headings (Collections, Category, Menswear)
// variant "md": 55.555px heading (Kids' Collection)
export default function SectionHeading({
  title,
  underline,
  underlineWidth,
  bleedY,
  bleedX,
  variant = 'lg',
  align = 'left',
}) {
  const variantClasses = variant === 'md'
    ? 'text-[55.555px] leading-[66px] mb-[3.99px]'
    : 'text-[66.144px] leading-[78px] mb-[5.33px]'
  const alignClasses = align === 'center' ? 'items-center' : 'items-start'

  return (
    <div className={`flex flex-col ${alignClasses}`}>
      <h2 className={`whitespace-nowrap font-abhaya font-bold text-maroon ${variantClasses}`}>{title}</h2>
      <Underline src={underline} width={underlineWidth} bleedY={bleedY} bleedX={bleedX} />
    </div>
  )
}
