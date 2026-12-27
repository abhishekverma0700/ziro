"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Clock3, House, MapPin, Search, ShoppingBag, X } from "lucide-react";
import { BrandMark } from "@/components/ui/brand-mark";
import { FoodImage } from "@/components/ui/food-image";
import { useCart } from "@/context/cart-context";
import { money, lineTotal } from "@/lib/pricing";

const locations = ["Bandra West", "Bandra Kurla Complex", "Andheri West", "Powai", "Jubilee Hills, Hyderabad"];

export function SiteHeader() {
  const { itemCount, lines, location, setLocation } = useCart();
  const pathname = usePathname();
  const router = useRouter();
  const [locationOpen, setLocationOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function focusSearch(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") { event.preventDefault(); searchInput.current?.focus(); }
    }
    window.addEventListener("keydown", focusSearch);
    return () => window.removeEventListener("keydown", focusSearch);
  }, []);

  function search(event: FormEvent) {
    event.preventDefault();
    router.push(`/discover${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ""}`);
  }

  return <>
    <header className="site-header">
      <div className="header-inner">
        <BrandMark />
        <form className="header-search" onSubmit={search} role="search"><Search size={17} /><input ref={searchInput} aria-label="Search restaurants or dishes" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Dishes, restaurants, moods…" /><kbd>⌘ K</kbd></form>
        <div className="header-actions">
          <div className="location-wrap">
            <button className="location-button" type="button" onClick={() => setLocationOpen((open) => !open)} aria-expanded={locationOpen}><span className="location-icon"><MapPin size={16} /></span><span className="location-copy"><small>Delivering to</small><strong>{location}</strong></span><ChevronDown size={14} /></button>
            <AnimatePresence>{locationOpen && <motion.div className="location-menu" initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6 }}><div className="menu-overline">YOUR NEIGHBOURHOOD</div>{locations.map((place) => <button type="button" key={place} className={place === location ? "location-option selected" : "location-option"} onClick={() => { setLocation(place); setLocationOpen(false); }}>{place}<span>{place === location ? "Current" : ""}</span></button>)}</motion.div>}</AnimatePresence>
          </div>
          <Link href="/profile" className="header-avatar" aria-label="Your profile">AM</Link>
          <button className="bag-button" type="button" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${itemCount} items`}><ShoppingBag size={19} /><span>Bag</span>{itemCount > 0 && <b>{itemCount}</b>}</button>
        </div>
      </div>
    </header>
    <nav className="mobile-nav" aria-label="Main navigation">
      <Link className={pathname === "/" ? "mobile-nav-item active" : "mobile-nav-item"} href="/"><House size={19} /><span>Home</span></Link>
      <Link className={pathname.startsWith("/discover") ? "mobile-nav-item active" : "mobile-nav-item"} href="/discover"><Search size={19} /><span>Explore</span></Link>
      <Link className={pathname.startsWith("/orders") ? "mobile-nav-item active" : "mobile-nav-item"} href="/orders/ZI-240518"><Clock3 size={19} /><span>Orders</span></Link>
      <Link className={pathname === "/profile" ? "mobile-nav-item active" : "mobile-nav-item"} href="/profile"><span className="nav-avatar">AM</span><span>You</span></Link>
    </nav>
    <AnimatePresence>
      {cartOpen && <div className="drawer-root"><motion.button className="drawer-scrim" aria-label="Close cart" onClick={() => setCartOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.aside className="cart-drawer" aria-label="Your bag" initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }} transition={{ type: "spring", damping: 29, stiffness: 280 }}>
        <div className="drawer-head"><div><p className="eyebrow">YOUR ORDER</p><h2>Your bag <span>({itemCount})</span></h2></div><button className="icon-button" onClick={() => setCartOpen(false)} aria-label="Close cart"><X size={19} /></button></div>
        {lines.length ? <><div className="drawer-items">{lines.map((line) => <div className="drawer-line" key={line.key}><div className="drawer-thumb"><FoodImage src={line.image} alt="" /></div><div className="drawer-line-copy"><strong>{line.name}</strong><small>{line.restaurantName} · {line.selectedOptions.map((option) => option.label).join(", ") || "As served"}</small><b>{money(lineTotal(line))}</b></div><span className="drawer-qty">×{line.quantity}</span></div>)}</div><div className="drawer-bottom"><div className="drawer-subtotal"><span>Subtotal</span><strong>{money(lines.reduce((sum, line) => sum + lineTotal(line), 0))}</strong></div><p>Delivery, taxes and offers are calculated at checkout.</p><Link href="/cart" className="button button-primary button-full" onClick={() => setCartOpen(false)}>Review your bag <ArrowRight size={17} /></Link></div></> : <div className="drawer-empty"><span className="empty-bag-icon"><ShoppingBag size={23} /></span><h3>Something delicious is missing.</h3><p>Your next favourite is only a few taps away.</p><Link href="/discover" className="button button-dark" onClick={() => setCartOpen(false)}>Explore restaurants</Link></div>}
      </motion.aside></div>}
    </AnimatePresence>
  </>;
}
