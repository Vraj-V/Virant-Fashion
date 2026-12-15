import { asset } from '../../assets'

// Two-segment underline exported from Figma. The wrapper has zero height and the
// SVG bleeds past it by the stroke width, exactly like the Figma frame.
export default function Underline({ src, width, bleedY = 1.65, bleedX = 0.48, className = '' }) {
  return (
    <div
      className={`relative h-0 ${className}`}
      style={{ width, '--bleed-y': `${bleedY}px`, '--bleed-x': `${bleedX}%` }}
    >
      <img
        className="absolute max-w-none"
        style={{
          left: 'calc(-1 * var(--bleed-x))',
          top: 'calc(-1 * var(--bleed-y))',
          width: 'calc(100% + 2 * var(--bleed-x))',
          height: 'calc(2 * var(--bleed-y))',
        }}
        src={asset(src)}
        alt=""
      />
    </div>
  )
}
