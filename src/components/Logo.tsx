import logoSrc from "../../assets/images/wismira-logo.svg?url";

type Props = {
  /** Size in Tailwind rem units (default: h-8 w-8) */
  className?: string;
};

/**
 * wismira community logo.
 * Uses the SVG file from ./assets/images/wismira-logo.svg.
 * Supports dark mode via CSS filter: the SVG uses `currentColor` so it inherits text color.
 */
export default function Logo({ className = "h-8 w-8" }: Props) {
  return (
    <img
      src={logoSrc}
      alt="wismira 具身数据社区"
      className={`${className} shrink-0 dark:brightness-0 dark:invert`}
      aria-hidden="true"
    />
  );
}
