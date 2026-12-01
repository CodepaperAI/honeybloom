"use client";

// Silent looping room tour. Nothing downloads until it is near the viewport,
// it pauses off-screen, and with reduced motion it stays on the poster frame.
import { useEffect, useRef } from "react";

type Props = {
  src: string;
  poster: string;
  width: number;
  height: number;
  /** Empty for a decorative background (hidden from assistive tech). */
  label: string;
  className?: string;
};

export function StudioVideo({ src, poster, width, height, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          if (!v.src) v.src = src;
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { rootMargin: "200px 0px" }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [src]);

  return (
    <video
      ref={ref}
      className={className}
      poster={poster}
      width={width}
      height={height}
      muted
      loop
      playsInline
      preload="none"
      {...(label ? { "aria-label": label } : { "aria-hidden": true, tabIndex: -1 })}
      disablePictureInPicture
    />
  );
}
