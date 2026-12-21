import treeMaskUrl from "@/assets/yggblox-tree-mask.png";

interface YggBloxMarkProps {
  size?: number;
  variant?: "badge" | "glyph";
  className?: string;
}

export function YggBloxMark({
  size = 52,
  variant = "badge",
  className = "",
}: YggBloxMarkProps) {
  const maskStyle = {
    WebkitMaskImage: `url(${treeMaskUrl})`,
    maskImage: `url(${treeMaskUrl})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
  } as const;

  if (variant === "glyph") {
    return (
      <span
        className={`relative inline-block shrink-0 ${className}`}
        style={{ width: size, height: size }}
        aria-hidden="true"
      >
        <span
          className="block h-full w-full scale-[1.28]"
          style={{ backgroundColor: "currentColor", ...maskStyle }}
        />
      </span>
    );
  }

  return (
    <div
      className={`relative inline-block ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        width={size}
        height={size}
        viewBox="0 0 512 512"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          x="32"
          y="32"
          width="448"
          height="448"
          rx="112"
          fill="currentColor"
          className="text-foreground"
        />
      </svg>
      <div
        className="pointer-events-none absolute inset-0"
        style={{ backgroundColor: "var(--background)", ...maskStyle }}
      />
    </div>
  );
}
export function YggVaultMedallion({ size = 46 }: { size?: number }) {
  const frame = Math.round(size * 2.52);
  return (
    <div
      className="relative mx-auto flex items-center justify-center"
      style={{ width: frame, height: frame }}
      aria-hidden="true"
    >
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-foreground/[0.045] blur-2xl" />
      <svg
        className="ygg-orbit-cw pointer-events-none absolute inset-0 h-full w-full text-foreground/[0.14]"
        viewBox="0 0 120 120"
        fill="none"
      >
        <circle cx="60" cy="60" r="57" stroke="currentColor" strokeWidth="0.6" strokeDasharray="3 7" />
      </svg>
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full text-foreground/40 dark:text-foreground/25"
        viewBox="0 0 120 120"
        fill="none"
      >
        <polygon
          points="60,6 106.8,33 106.8,87 60,114 13.2,87 13.2,33"
          fill="color-mix(in oklch, var(--card) 75%, transparent)"
          stroke="currentColor"
          strokeWidth="1"
        />
        <polygon
          points="60,12 101.6,36 101.6,84 60,108 18.4,84 18.4,36"
          stroke="currentColor"
          strokeOpacity="0.4"
          strokeWidth="0.7"
        />
        <line x1="60" y1="2" x2="60" y2="9" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
        <line x1="60" y1="111" x2="60" y2="118" stroke="currentColor" strokeOpacity="0.65" strokeWidth="1" />
        <circle cx="106.8" cy="33" r="1.5" fill="currentColor" fillOpacity="0.55" />
        <circle cx="106.8" cy="87" r="1.5" fill="currentColor" fillOpacity="0.55" />
        <circle cx="13.2" cy="87" r="1.5" fill="currentColor" fillOpacity="0.55" />
        <circle cx="13.2" cy="33" r="1.5" fill="currentColor" fillOpacity="0.55" />
      </svg>
      <YggBloxMark size={size} className="relative drop-shadow-md" />
    </div>
  );
}
