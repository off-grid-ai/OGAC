'use client';

import { type CSSProperties, memo, type ReactNode } from 'react';

// An animated aurora gradient clipped to text. Restrained to ONE accent word in the hero.
// Emerald-tuned to the Off Grid palette; falls back to a static fill under reduced motion.
interface AuroraTextProps {
  children: ReactNode;
  className?: string;
  colors?: string[];
  speed?: number;
}

export const AuroraText = memo(function AuroraText({
  children,
  className = '',
  colors = ['#34D399', '#059669', '#10B981', '#047857'],
  speed = 1,
}: AuroraTextProps) {
  const style: CSSProperties = {
    backgroundImage: `linear-gradient(135deg, ${colors.join(', ')}, ${colors[0]})`,
    backgroundSize: '200% auto',
    WebkitBackgroundClip: 'text',
    backgroundClip: 'text',
    color: 'transparent',
    animationDuration: `${8 / speed}s`,
  };

  return (
    // The words render ONCE. An sr-only copy beside an aria-hidden visible copy put them in the DOM
    // twice, so copy-paste, crawlers and link previews read the hero as "X X". Gradient-clipped text
    // is still real text, so screen readers read this span as is.
    <span className={`og-aurora relative inline-block bg-clip-text ${className}`} style={style}>
      {children}
    </span>
  );
});
