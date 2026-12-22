export interface BrandMarkProps {
  className?: string;
}

export interface BrandLogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Renders the chamfered JWL monogram seal mark tuned for Preset B (Expressive Interactive Dev Blog).
 * Uses CSS custom-property tokens so Light (#FCFCFD / Indigo #3B5BDB) and Dark (#0B0E14 / Indigo #748FFC) adapt cleanly.
 */
export function BrandMark({ className = "h-[28px] w-[28px] shrink-0" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`${className} transition-transform duration-150 group-hover:scale-105`}
    >
      {/* 2-corner 45-degree chamfered seal frame with Indigo stroke */}
      <path
        d="M1.5 1.5H22.75L26.5 5.25V26.5H5.25L1.5 22.75Z"
        strokeWidth="1.5"
        strokeLinejoin="miter"
        className="fill-accent-soft/75 stroke-accent transition-colors duration-150 group-hover:fill-accent-soft"
      />

      {/* Geometric JWL monogram */}
      <g className="text-ink transition-colors duration-150 group-hover:text-accent">
        <path
          d="M7.72 8.5V17.65A1.18 1.18 0 0 1 5.36 17.65V16.35"
          stroke="currentColor"
          strokeWidth="1.45"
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
 * Preset B expressive brand lockup:
 * 28x28 chamfered Indigo seal + bold Pretendard "Jade" + signature Coral period dot.
 */
export function BrandLogo({
  className = "",
  showWordmark = true,
}: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`.trim()}>
      <BrandMark />

      {showWordmark && (
        <span className="font-sans text-[20px] font-bold leading-none tracking-[-0.03em] text-ink transition-colors duration-150 group-hover:text-accent">
          Jade
          <span className="ml-[1px] inline-block text-warn transition-transform duration-150 group-hover:-translate-y-[1px]">
            .
          </span>
        </span>
      )}
    </span>
  );
}
