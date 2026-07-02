import { useState } from 'react'

interface Props {
  src: string
  alt: string
  /** Shown while no image asset exists at `src`. */
  placeholder: string
  className?: string
}

/**
 * Replaces the prototype's image-slot component. Renders the image if the
 * asset exists (drop files into /public/images), otherwise a console-styled
 * placeholder.
 */
export function ImageSlot({ src, alt, placeholder, className = '' }: Props) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center text-center font-mono text-[10px] tracking-[0.14em] text-cream/35 p-4 ${className}`}
        style={{ background: 'rgba(15,17,20,0.7)' }}
      >
        {placeholder}
      </div>
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
