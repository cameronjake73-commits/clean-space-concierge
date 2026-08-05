import logo from "@/assets/logo.png";

/**
 * Single source of truth for the Clean Space UK brand mark.
 *
 * TO REPLACE THE LOGO: drop your new file in at `src/assets/logo.png`
 * (transparent PNG works best). It will update the navigation, mobile menu,
 * footer and any other branding automatically.
 * For the browser tab icon, also replace `public/favicon.png`.
 */

type LogoSize = "sm" | "md" | "lg";

const SIZES: Record<LogoSize, string> = {
  sm: "h-10 w-auto sm:h-12",
  md: "h-12 w-auto sm:h-14 md:h-16",
  lg: "h-16 w-auto sm:h-20",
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
      width={452}
      height={182}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      className={`w-auto max-w-[190px] bg-transparent object-contain object-left sm:max-w-[240px] ${SIZES[size]} ${className}`}
    />
  );
}
