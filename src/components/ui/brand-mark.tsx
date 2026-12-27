import Link from "next/link";

export function BrandMark({ light = false, small = false }: { light?: boolean; small?: boolean }) {
  return <Link href="/" className={`brand-mark${light ? " brand-mark-light" : ""}${small ? " brand-mark-small" : ""}`} aria-label="ZIOR home">
    <svg className="brand-symbol" viewBox="0 0 34 34" aria-hidden="true"><path d="M7 8.25h20L10 25.75h17" /><path d="M17 3.5v27" className="brand-stem" /></svg>
    <span>ZIOR<span className="brand-period">.</span></span>
  </Link>;
}
