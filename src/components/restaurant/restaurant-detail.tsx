"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, MapPin, MessageCircle, Star, Truck, UtensilsCrossed } from "lucide-react";
import type { Restaurant } from "@/types";
import { FoodImage } from "@/components/ui/food-image";
import { FoodItemCard } from "@/components/restaurant/food-item-card";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { money } from "@/lib/pricing";

export function RestaurantDetail({ restaurant }: { restaurant: Restaurant }) {
  const { favorites, toggleFavorite } = useCart();
  const toast = useToast();
  const [activeSection, setActiveSection] = useState(restaurant.menu[0]?.id ?? "");
  const [menuSearch, setMenuSearch] = useState("");
  const favorite = favorites.includes(restaurant.slug);
  useEffect(() => {
    function scrollToSection() {
      const sections = restaurant.menu.map((item) => document.getElementById(item.id)).filter(Boolean) as HTMLElement[];
      const current = sections.find((section) => section.getBoundingClientRect().top > 80);
      if (current) setActiveSection(current.id);
    }
    window.addEventListener("scroll", scrollToSection, { passive: true });
    return () => window.removeEventListener("scroll", scrollToSection);
  }, [restaurant.menu]);

  const totalItems = restaurant.menu.reduce((sum, section) => sum + section.items.length, 0);
  return <main className="restaurant-detail-page">
    <div className="restaurant-hero page-wrap"><div className="restaurant-hero-image"><FoodImage src={restaurant.image} alt={`${restaurant.name} signature dishes`} priority sizes="(max-width: 700px) 100vw, 1100px" /><span className="restaurant-hero-gradient" /><span className="hero-photo-index">ZIOR TABLE NO. {restaurant.id.slice(1).padStart(2, "0")}</span></div>
      <div className="restaurant-hero-content"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/discover">Restaurants</Link><span>/</span><span>{restaurant.name}</span></div><div className="restaurant-heading-row"><div><p className="eyebrow">A NEIGHBOURHOOD ORIGINAL</p><h1>{restaurant.name}<span className="brand-period">.</span></h1><p className="restaurant-tagline">{restaurant.descriptor}</p></div><button className={`save-restaurant${favorite ? " saved" : ""}`} onClick={() => { toggleFavorite(restaurant.slug); toast(favorite ? "Removed from your favourites" : "Saved to your favourites"); }}><Heart size={17} fill={favorite ? "currentColor" : "none"} />{favorite ? "Saved" : "Save"}</button></div>
        <div className="restaurant-hero-meta"><span className="rating-hero"><Star size={15} fill="currentColor" />{restaurant.rating.toFixed(1)} <small>({restaurant.reviews.toLocaleString("en-IN")} reviews)</small></span><i /><span>{restaurant.cuisines.join(" · ")}</span><i /><span>₹{restaurant.priceForTwo} for two</span></div>
        <div className="restaurant-facts"><div><span className="fact-icon"><Truck size={17} /></span><span><b>{restaurant.deliveryMins}–{restaurant.deliveryMins + 8} min</b><small>Delivery time</small></span></div><div><span className="fact-icon"><MapPin size={17} /></span><span><b>{restaurant.deliveryFee ? money(restaurant.deliveryFee) : "Free"}</b><small>Delivery fee</small></span></div><div><span className="fact-icon"><UtensilsCrossed size={17} /></span><span><b>{money(restaurant.minOrder)}</b><small>Minimum order</small></span></div><div><span className="fact-icon"><MessageCircle size={17} /></span><span><b>Thoughtfully packed</b><small>Good to the last bite</small></span></div></div>
      </div>
    </div>
    <div className="menu-sticky"><div className="menu-sticky-inner page-wrap"><div className="menu-tabs" role="tablist" aria-label="Menu sections">{restaurant.menu.map((section) => <a key={section.id} className={activeSection === section.id ? "menu-tab active" : "menu-tab"} href={`#${section.id}`} onClick={() => setActiveSection(section.id)}>{section.name}</a>)}</div><label className="menu-search"><input value={menuSearch} onChange={(event) => setMenuSearch(event.target.value)} placeholder="Search this menu" aria-label="Search this menu" /></label></div></div>
    <div className="menu-content page-wrap"><div className="menu-main"><div className="menu-intro"><div><p className="eyebrow">COOKED WITH INTENTION</p><h2>Worth a closer look.</h2><p>{totalItems} good things, all made to order.</p></div><div className="menu-diet-note"><span className="diet-mark veg"><i /></span><span>Vegetarian</span><span className="diet-mark nonveg"><i /></span><span>Contains meat</span></div></div>
      {restaurant.menu.map((section) => { const matches = section.items.filter((item) => `${item.name} ${item.description}`.toLowerCase().includes(menuSearch.trim().toLowerCase())); return matches.length ? <section className="menu-section" id={section.id} key={section.id}><div className="menu-section-title"><div><h3>{section.name}</h3><span>{matches.length} dishes</span></div><i /></div><div className="menu-items-grid">{matches.map((item) => <FoodItemCard key={item.id} item={item} restaurant={restaurant} />)}</div></section> : null; })}
      {restaurant.menu.every((section) => !section.items.some((item) => `${item.name} ${item.description}`.toLowerCase().includes(menuSearch.trim().toLowerCase()))) && <div className="no-results menu-no-results"><span className="eyebrow">NOT ON THIS MENU</span><h2>Nothing by that name.</h2><p>Try another dish, or let us help you discover something new.</p><button className="button button-dark" onClick={() => setMenuSearch("")}>Show me everything</button></div>}
    </div><aside className="restaurant-aside"><div className="aside-note"><span className="aside-note-icon">✳</span><p className="eyebrow">THE ZIOR TAKE</p><h3>Good food.<br /><em>No shortcuts.</em></h3><p>Every dish is made to order and packed with care, so what leaves their kitchen arrives like it should.</p><div className="aside-note-signature">The good people at ZIOR <span>↗</span></div></div><div className="aside-offer"><span className="eyebrow">A LITTLE EXTRA</span><strong>{restaurant.offer ?? "Something good is on the way"}</strong><small>Offer automatically applied at checkout</small></div></aside></div>
    <div className="restaurant-bottom-note page-wrap"><span>GOOD FOOD, BETTER COMPANY.</span><Link href="/discover">Back to all restaurants ↗</Link></div>
  </main>;
}
