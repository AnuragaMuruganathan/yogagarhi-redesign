/* eslint-disable @next/next/no-img-element */
import data from "@/lib/images.json";

type Entry = { w: number; h: number; v: number[] };
const images = data as Record<string, Entry>;

type Props = {
  name: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  position?: string;
};

/** Responsive <img> for the pre-built WebP variants in /public/img. */
// Framed photos use object-fit: cover, often in frames taller than the photo's ratio,
// so they need a wider source than the frame itself. The default hint reflects that.
const COVER_SIZES = "(min-width: 1024px) 60vw, 160vw";

export default function Img({ name, alt, sizes = COVER_SIZES, priority, className, position }: Props) {
  const m = images[name];
  if (!m) throw new Error(`Unknown image: ${name}`);
  const largest = m.v[m.v.length - 1];
  return (
    <img
      src={`/img/${name}-${largest}.webp`}
      srcSet={m.v.map((w) => `/img/${name}-${w}.webp ${w}w`).join(", ")}
      sizes={sizes}
      width={largest}
      height={Math.round((m.h * largest) / m.w)}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      className={className}
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
