import Image from 'next/image';
import type { Spot } from '@/lib/landing-visuals';

// A line drawing on its own light tile (the drawings carry the light ground, so they read the same in
// both themes; dark mode dims them a touch so they don't glare). Square, rounded to the inset radius.
export function SpotDrawing({
  spot,
  className = '',
  sizes = '320px',
}: Readonly<{ spot: Spot; className?: string; sizes?: string }>) {
  return (
    <Image
      src={spot.src}
      alt={spot.alt}
      width={640}
      height={640}
      sizes={sizes}
      className={`o-spot aspect-square rounded-lg object-cover ${className}`}
    />
  );
}
