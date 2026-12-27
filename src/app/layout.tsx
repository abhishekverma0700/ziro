import type { Metadata } from "next";
import { AppProviders } from "@/components/layout/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "ZIOR — Cravings, meet their match.", template: "%s · ZIOR" },
  description: "Good food has a way of making a day. Find the dishes and neighbourhood kitchens you’ll think about tomorrow.",
  icons: { icon: "/brand/zior-mark.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><AppProviders><SiteHeader />{children}<SiteFooter /></AppProviders></body></html>;
}
