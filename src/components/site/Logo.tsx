import logo from "@/assets/logo.png";

/**
 * Single source of truth for the Clean Space UK brand mark.
 *
 * TO REPLACE THE LOGO: drop your new file in at `src/assets/logo.png`
 * (same filename, any square-ish or wide PNG/SVG works). It will update the
 * navigation, mobile menu, footer and any other branding automatically.
 * For the browser tab icon, also replace `public/favicon.png`.
 */

type LogoSize = "sm" | "md" | "lg";

const SIZES: Record<LogoSize, string> = {
  sm: "h-7 w-auto sm:h-8",
  md: "h-8 w-auto sm:h-9 md:h-10",
  lg: "h-10 w-auto sm:h-12",
};

export function Logo({
  size = "md",
  className = "",
  priority = false,
}: {
  size?: LogoSize;
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={logo}
      alt="Clean Space UK"
      width={160}
      height={40}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`max-w-[150px] object-contain object-left sm:max-w-[180px] ${SIZES[size]} ${className}`}
    />
  );
}
