import { cn } from '@/lib/utils';

// Card list for the workspace (Knowledge / Projects / Prompts): the responsive grid on desktop, one
// swipeable row on a phone. The phone behaviour is the console's shared `og-rail` class
// (src/app/(console)/console-mobile.css), so this renders the cards ONCE and the CSS decides the
// layout per viewport. It used to render every card twice (a rail hidden at sm+, a grid hidden
// below), which doubled the DOM and the work for every list.
export function CardRail({
  children,
  className,
}: Readonly<{ children: React.ReactNode; className?: string }>) {
  return (
    <div className={cn('og-rail grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4', className)}>
      {children}
    </div>
  );
}
