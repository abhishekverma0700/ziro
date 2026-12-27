"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowDownWideNarrow, Grid2X2, List, MapPin, RotateCcw, Search, SlidersHorizontal, Sparkles, Star, Timer } from "lucide-react";
import { motion } from "framer-motion";
import { restaurants } from "@/data/restaurants";
import { RestaurantCard } from "@/components/restaurant/restaurant-card";
import { useCart } from "@/context/cart-context";
import type { Cuisine } from "@/types";

const cuisines: Cuisine[] = ["North Indian", "South Indian", "Chinese", "Italian", "Pizza", "Burgers", "Biryani", "Desserts", "Healthy", "Street food"];
const priceChoices = ["Under ₹500", "₹500–₹800", "₹800+"];
const timeChoices = ["Under 25 min", "Under 35 min", "Any time"];

export function DiscoveryContent({ initialQuery = "", initialCuisine = "", initialSort = "recommended" }: { initialQuery?: string; initialCuisine?: string; initialSort?: string }) {
  const { location } = useCart();
  const [query, setQuery] = useState(initialQuery);
  const [selectedCuisines, setSelectedCuisines] = useState<string[]>(initialCuisine ? [initialCuisine] : []);
  const [ratingOnly, setRatingOnly] = useState(false);
  const [price, setPrice] = useState("");
  const [time, setTime] = useState("Any time");
  const [sort, setSort] = useState(initialSort);
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [filtersOpen, setFiltersOpen] = useState(false);

  const results = useMemo(() => {
    const text = query.trim().toLowerCase();
    const filtered = restaurants.filter((restaurant) => {
      const searchable = `${restaurant.name} ${restaurant.descriptor} ${restaurant.cuisines.join(" ")} ${restaurant.menu.flatMap((section) => section.items.map((item) => item.name)).join(" ")}`.toLowerCase();
      if (text && !searchable.includes(text)) return false;
      if (selectedCuisines.length && !selectedCuisines.some((cuisine) => restaurant.cuisines.includes(cuisine as Cuisine))) return false;
      if (ratingOnly && restaurant.rating < 4.7) return false;
      if (price === "Under ₹500" && restaurant.priceForTwo >= 500) return false;
      if (price === "₹500–₹800" && (restaurant.priceForTwo < 500 || restaurant.priceForTwo > 800)) return false;
      if (price === "₹800+" && restaurant.priceForTwo < 800) return false;
      if (time === "Under 25 min" && restaurant.deliveryMins > 25) return false;
      if (time === "Under 35 min" && restaurant.deliveryMins > 35) return false;
      return true;
    });
    return filtered.sort((a, b) => sort === "rating" ? b.rating - a.rating : sort === "fastest" ? a.deliveryMins - b.deliveryMins : sort === "price-low" ? a.priceForTwo - b.priceForTwo : b.reviews - a.reviews);
  }, [query, selectedCuisines, ratingOnly, price, time, sort]);
  const activeCount = selectedCuisines.length + Number(ratingOnly) + Number(Boolean(price)) + Number(time !== "Any time");
  function toggleCuisine(value: string) { setSelectedCuisines((current) => current.includes(value) ? current.filter((item) => item !== value) : [...current, value]); }
  function reset() { setQuery(""); setSelectedCuisines([]); setRatingOnly(false); setPrice(""); setTime("Any time"); setSort("recommended"); }

  return <main className="discovery-page page-wrap">
    <div className="discovery-intro"><div><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Discover</span></div><p className="eyebrow">A GOOD PLACE TO START</p><h1>Find your <em>kind of good.</em></h1><p className="discovery-lede"><MapPin size={15} /> Freshly picked for <strong>{location}, Mumbai</strong></p></div><div className="discovery-note"><span className="note-sun"><Sparkles size={19} /></span><p>Made for the<br /><em>“what should we eat?”</em><br />moment.</p></div></div>
    <div className="discovery-search"><Search size={19} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="A dish, a place, a feeling…" aria-label="Search restaurants and dishes" />{query && <button type="button" aria-label="Clear search" onClick={() => setQuery("")}>×</button>}<span>⌘ K</span></div>
    <div className="discovery-cuisine-scroll"><button className={selectedCuisines.length === 0 ? "cuisine-chip selected" : "cuisine-chip"} onClick={() => setSelectedCuisines([])}>Everything</button>{cuisines.map((cuisine) => <button key={cuisine} className={selectedCuisines.includes(cuisine) ? "cuisine-chip selected" : "cuisine-chip"} onClick={() => toggleCuisine(cuisine)}>{cuisine}</button>)}</div>
    <div className="discovery-toolbar"><div className="results-count"><span>THE GOOD LIST</span><strong>{results.length} places</strong></div><button className={`filter-mobile-button${filtersOpen ? " active" : ""}`} onClick={() => setFiltersOpen((value) => !value)}><SlidersHorizontal size={16} /> Filters {activeCount > 0 && <b>{activeCount}</b>}</button><div className="sort-wrap"><ArrowDownWideNarrow size={16} /><label htmlFor="sort-select">Sort</label><select id="sort-select" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="rating">Top rated</option><option value="fastest">Fastest delivery</option><option value="price-low">Price: low to high</option></select><div className="layout-switch"><button className={layout === "grid" ? "active" : ""} aria-label="Show grid" onClick={() => setLayout("grid")}><Grid2X2 size={16} /></button><button className={layout === "list" ? "active" : ""} aria-label="Show list" onClick={() => setLayout("list")}><List size={17} /></button></div></div></div>
    <div className="discovery-layout">
      <aside className={`filter-panel${filtersOpen ? " filters-open" : ""}`}><div className="filter-heading"><div><span className="eyebrow">YOUR WAY</span><h2>Fine-tune it.</h2></div><button className="reset-button" onClick={reset}><RotateCcw size={13} /> Reset</button></div>
        <div className="filter-group"><h3>Rating <Star size={14} /></h3><button className={`filter-choice${ratingOnly ? " checked" : ""}`} onClick={() => setRatingOnly((value) => !value)}><span className="check-box">{ratingOnly ? "✓" : ""}</span>4.7 and above<small>Local love</small></button></div>
        <div className="filter-group"><h3>Price for two</h3>{priceChoices.map((choice) => <button key={choice} className={`filter-choice${price === choice ? " checked" : ""}`} onClick={() => setPrice((value) => value === choice ? "" : choice)}><span className="check-box">{price === choice ? "✓" : ""}</span>{choice}</button>)}</div>
        <div className="filter-group"><h3>Delivery time <Timer size={14} /></h3>{timeChoices.map((choice) => <button key={choice} className={`filter-choice${time === choice ? " checked" : ""}`} onClick={() => setTime(choice)}><span className="radio-dot">{time === choice && <i />}</span>{choice}</button>)}</div>
      </aside>
      <div className={`discovery-results${layout === "list" ? " list-view" : ""}`}>
        {results.length ? <motion.div layout className="restaurant-grid">{results.map((restaurant, index) => <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} compact={layout === "list"} />)}</motion.div> : <div className="no-results"><div className="no-results-icon"><Search size={22} /></div><span className="eyebrow">A LITTLE TOO SPECIFIC?</span><h2>No matches this time.</h2><p>Try another dish or clear a filter. Your next favourite’s still out there.</p><button className="button button-dark" onClick={reset}>Clear your filters</button></div>}
      </div>
    </div>
  </main>;
}
