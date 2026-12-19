import { useTheme } from "../../lib/theme";

/**
 * Pixel-cloud banner, used as a short page header strip.
 *
 * The banner PNG is an opaque rectangle, so the blend comes from CSS: a bottom
 * mask, matching gradients at the left and right edges, and a fixed grayscale
 * filter. The light theme inverts the same image, so there is only one file
 * (see the .banner rules in index.css).
 */
export function PixelBanner() {
  const { theme } = useTheme();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none relative h-[clamp(84px,11vw,132px)] w-full overflow-hidden"
    >
      <img
        src="/banner/type2-dark.webp"
        srcSet="/banner/type2-dark-768.webp 768w, /banner/type2-dark-1280.webp 1280w, /banner/type2-dark-1440.webp 1440w, /banner/type2-dark-1728.webp 1728w, /banner/type2-dark.webp 2172w"
        sizes="100vw"
        alt=""
        width={2172}
        height={530}
        fetchPriority="high"
        decoding="async"
        className="banner-img h-full w-full object-cover object-[center_46%] [filter:var(--banner-filter)] [mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_58%,transparent_100%)]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-bg" />
      <div className="absolute inset-0 bg-gradient-to-r from-bg via-transparent to-bg" />
      <span className="sr-only">{theme}</span>
    </div>
  );
}
