import { asset } from '../../assets'

// Figma crops images by sizing/offsetting the source inside a clipped frame.
// `crop` holds those values in percent of the frame: { w, h, l, t }.
export default function CropImage({ src, crop, alt = '', className = '' }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <img
        className="absolute max-w-none"
        src={asset(src)}
        alt={alt}
        style={{
          width: `${crop.w}%`,
          height: `${crop.h}%`,
          left: `${crop.l}%`,
          top: `${crop.t}%`,
        }}
      />
    </div>
  )
}
