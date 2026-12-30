import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import { Placeholder } from "@/components/placeholder";
import { cn } from "@/lib/utils";

interface PhotoProps {
  /** Path relative to /public/images, e.g. "tours/curu/hero.jpg" */
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  compact?: boolean;
  /** Placeholder label position while the photo is missing. */
  align?: "center" | "top";
  /** Focal point kept in view when the photo is cropped (CSS object-position). Defaults to the center. */
  position?: string;
}

/** True when the file is in /public/images. Server-only. */
export function photoExists(src: string) {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", "images", src));
  } catch {
    return false;
  }
}

/**
 * Server component. Renders the real photo with next/image once the file exists in /public/images,
 * otherwise a placeholder (labelled with the expected file name in development only). The wrapping element must be `relative` with a fixed aspect ratio.
 */
export function Photo({ src, alt, className, sizes = "100vw", priority, compact, align, position }: PhotoProps) {
  if (photoExists(src)) {
    return (
      <Image
        src={`/images/${src}`}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", className)}
        style={position ? { objectPosition: position } : undefined}
      />
    );
  }
  return <Placeholder src={src} alt={alt} fill compact={compact} align={align} className={className} label={process.env.NODE_ENV !== "production"} />;
}
