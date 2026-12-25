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
