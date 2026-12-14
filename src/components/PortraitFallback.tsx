import { profile } from '../data/content'

/** Plain photo with a red-orange tint. Used while Three.js loads, without WebGL, or with reduced motion. */
export default function PortraitFallback() {
  return (
    <img
      src={profile.photo}
      alt={`Portrait of ${profile.name}`}
      width={1000}
      height={1080}
      className="absolute inset-0 h-full w-full object-contain"
      style={{ filter: 'sepia(1) saturate(4) hue-rotate(185deg) contrast(1.05) brightness(0.95)' }}
    />
  )
}
