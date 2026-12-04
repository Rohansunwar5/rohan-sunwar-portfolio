import { cn } from "@/lib/utils";

/**
 * Two copies side by side, slid left by one copy's width: seamless while one copy is wider than the screen.
 * `gap` must be a padding-right class matching the copies' gap (e.g. "gap-2 pr-2") so both copies are equal.
 */
export function Marquee({
  children,
  gap = "gap-2 pr-2",
  reverse,
  className,
}: {
  children: React.ReactNode;
  gap?: string;
  reverse?: boolean;
  className?: string;
}) {
  const copy = cn("flex shrink-0 items-center", gap);
  return (
    <div className={cn("flex overflow-hidden", className)}>
      <div className={cn("flex shrink-0 motion-safe:animate-marquee", reverse && "[animation-direction:reverse]")}>
        <div className={copy}>{children}</div>
        <div className={copy} aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
