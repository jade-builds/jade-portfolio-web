export interface BrandMarkProps {
  className?: string;
}

export interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Renders the Bauhaus/Swiss geometric JWL frame mark tuned for Preset C (Swiss Editorial Magazine).
 * Uses CSS custom-property tokens so Light (#FAFAFA / #09090B / Cobalt #0055FF) and Dark (#09090B / #FAFAFA / Cobalt #3B82F6) adapt cleanly.
 */
export function BrandMark({ className = "h-[28px] w-[28px] shrink-0" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      {/* 2px geometric Bauhaus frame with Electric Cobalt stroke */}
      <rect
        x="1"
        y="1"
        width="26"
        height="26"
        rx="2"
        strokeWidth="2"
        className="fill-surface stroke-accent transition-colors duration-150 group-hover:fill-accent-soft"
      />

      {/* Geometric JWL monogram */}
      <g className="text-ink transition-colors duration-150">
        <path
          d="M7.72 8.5V17.65A1.18 1.18 0 0 1 5.36 17.65V16.35"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="butt"
        />
        <path
          d="M9.98 8.5L11.4 8.5L12.46 15.65L14 10.23L15.54 15.65L16.6 8.5L18.02 8.5L16.32 19.5L15.16 19.5L14 15.05L12.84 19.5L11.68 19.5Z"
          fill="currentColor"
        />
        <path
          d="M19.55 8.5H20.97V18.08H23.35V19.5H19.55Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );
}

/**
 * Preset C Swiss Tech brand lockup:
 * 28x28 geometric Cobalt frame (2px stroke) + bold "Jade" + signature Vermilion period dot.
 */
export function BrandLogo({
  className = "",
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <BrandMark />

      {showWordmark && (
        <span className="font-sans text-[20px] font-bold leading-none tracking-[-0.035em] text-ink transition-colors duration-150 group-hover:text-accent">
          Jade
          <span className="ml-[1px] inline-block text-warn">.</span>
        </span>
      )}
    </span>
  );
}
