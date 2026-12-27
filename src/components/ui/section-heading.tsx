import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function SectionHeading({ eyebrow, title, detail, href, action = "See all" }: { eyebrow?: string; title: string; detail?: string; href?: string; action?: string }) {
  return <div className="section-heading">
    <div>{eyebrow && <p className="eyebrow">{eyebrow}</p>}<h2>{title}</h2>{detail && <p className="section-detail">{detail}</p>}</div>
    {href && <Link className="text-link" href={href}>{action}<ArrowUpRight size={16} /></Link>}
  </div>;
}
