import Image from "next/image";

import type { Capture } from "@/data/work";
import { cn } from "@/lib/utils";

type ProductCaptureProps = {
  capture: Capture;
  sizes: string;
  className?: string;
};

/** A framed product screenshot that follows the site theme when it can. */
export function ProductCapture({
  capture: { src, darkSrc, width, height, alt },
  sizes,
  className,
}: ProductCaptureProps) {
  const image = { width, height, sizes };

  return (
    <div
      className={cn("bg-muted overflow-hidden rounded-xl border", className)}
    >
      {/* Lazy loading skips whichever image the theme hides. */}
      <Image
        {...image}
        src={src}
        alt={alt}
        className={cn("h-auto w-full", darkSrc && "dark:hidden")}
      />
      {darkSrc && (
        <Image
          {...image}
          src={darkSrc}
          alt={alt}
          className="hidden h-auto w-full dark:block"
        />
      )}
    </div>
  );
}
