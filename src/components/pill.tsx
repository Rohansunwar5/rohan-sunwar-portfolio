import { cn } from "@/lib/utils";
import Link from "next/link";

type Variant = "default" | "highlight" | "outline" | "icon";
type Size = 24 | 32 | 36;

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
  target?: string;
  rel?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  "aria-label"?: string;
};

const SIZE: Record<Size, string> = { 24: "h-6 text-[12px]", 32: "h-8 text-small", 36: "h-9 text-small" };
const ICON_SIZE: Record<Size, string> = { 24: "w-6", 32: "w-8", 36: "w-9" };
const VARIANT: Record<Variant, string> = {
  default: "bg-button-bg hover:bg-bg-highlight",
  highlight: "bg-bg-highlight text-white hover:bg-bg-highlight/80",
  outline: "border border-border-bold hover:bg-fg hover:text-bg",
  icon: "bg-button-bg hover:bg-bg-highlight",
};

/** Metalab-style pill. Link for internal hrefs, <a> for external/mailto, <button> without href. */
export function Pill({ href, variant = "default", size = 32, className, children, ...rest }: Props) {
  const classes = cn(
    "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-sans text-fg",
    "transition-colors duration-300 ease-out-expo",
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-border-highlight",
    SIZE[size],
    variant === "icon" ? ICON_SIZE[size] : "px-4",
    VARIANT[variant],
    className
  );

  if (!href) {
    return (
      <button type="button" className={classes} {...rest}>
        {children}
      </button>
    );
  }
  if (href.startsWith("/") || href.startsWith("#")) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={classes} {...rest}>
      {children}
    </a>
  );
}
