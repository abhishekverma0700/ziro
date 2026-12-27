import Link from "next/link";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function NotFound() {
  return <main className="not-found-page page-wrap"><Sparkles size={24} /><p className="eyebrow">A LITTLE OFF THE MENU</p><h1>That page wandered<br /><em>off for a bite.</em></h1><p>Let’s get you back to something lovely.</p><Link className="button button-primary" href="/">Back to ZIOR <ArrowLeft size={16} /></Link></main>;
}
