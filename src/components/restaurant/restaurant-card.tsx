"use client";

import Link from "next/link";
import { ArrowUpRight, Heart, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Restaurant } from "@/types";
import { FoodImage } from "@/components/ui/food-image";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";

export function RestaurantCard({ restaurant, compact = false, index = 0 }: { restaurant: Restaurant; compact?: boolean; index?: number }) {
  const { favorites, toggleFavorite } = useCart();
  const toast = useToast();
  const isFavorite = favorites.includes(restaurant.slug);
  return <motion.article className={`restaurant-card${compact ? " restaurant-card-compact" : ""}`} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .42, delay: index * .045, ease: [.22, .61, .36, 1] }}>
    <Link href={`/restaurants/${restaurant.slug}`} className="restaurant-image-wrap">
      <FoodImage src={restaurant.image} alt={`${restaurant.name} cuisine`} sizes="(max-width: 650px) 88vw, (max-width: 1000px) 44vw, 30vw" />
      <span className="image-scrim" />
      {restaurant.badge && <span className="image-badge">{restaurant.badge}</span>}
      {restaurant.offer && <span className="image-offer">{restaurant.offer}</span>}
      <span className="open-arrow"><ArrowUpRight size={17} /></span>
    </Link>
    <button className={`favorite-button${isFavorite ? " is-favorite" : ""}`} type="button" aria-label={isFavorite ? `Remove ${restaurant.name} from favourites` : `Add ${restaurant.name} to favourites`} onClick={() => { toggleFavorite(restaurant.slug); toast(isFavorite ? "Removed from your favourites" : "Saved to your favourites"); }}><Heart size={17} fill={isFavorite ? "currentColor" : "none"} /></button>
    <div className="restaurant-card-body">
      <div className="restaurant-title-row"><Link href={`/restaurants/${restaurant.slug}`}><h3>{restaurant.name}</h3></Link><span className="rating-pill"><Star size={12} fill="currentColor" />{restaurant.rating.toFixed(1)}</span></div>
      <p className="restaurant-descriptor">{restaurant.descriptor}</p>
      <div className="restaurant-meta"><span>{restaurant.cuisines.slice(0, 2).join(" · ")}</span><i /><span>₹{restaurant.priceForTwo} for two</span><i /><span>{restaurant.deliveryMins} min</span></div>
    </div>
  </motion.article>;
}
