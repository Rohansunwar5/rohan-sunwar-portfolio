"use client";

import { REDUCED } from "@/components/motion/gsap";
import type { Asset } from "@/lib/assets";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef } from "react";

type Props = {
  asset: Asset | null;
  alt: string;
  sizes: string;
  priority?: boolean;
  className?: string;
  fallbackLabel?: string;
};

/** Fills its (relative, sized) parent with a video, an image, or a placeholder panel. */
export function Media({ asset, alt, sizes, priority, className, fallbackLabel }: Props) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Loops autoplay only when motion is welcome; otherwise the poster stays.
    if (video.current && !matchMedia(REDUCED).matches) video.current.play().catch(() => {});
  }, [asset]);

  if (!asset) {
    return (
      <div className={cn("absolute inset-0 grid place-items-center bg-bg-subtle", className)}>
        {fallbackLabel && <span className="label text-text-subtle">{fallbackLabel}</span>}
      </div>
    );
  }

  if (asset.kind === "video") {
    return (
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="metadata"
        poster={asset.poster}
        aria-label={alt || undefined}
        aria-hidden={alt ? undefined : true}
        className={cn("absolute inset-0 h-full w-full object-cover", className)}
      >
        {asset.webm && <source src={asset.webm} type="video/webm" />}
        <source src={asset.src} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      src={asset.src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", className)}
    />
  );
}
