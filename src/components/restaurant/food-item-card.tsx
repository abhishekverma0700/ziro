"use client";

import { useState } from "react";
import { ArrowUpRight, Flame, Plus, Star } from "lucide-react";
import type { MenuItem, Restaurant } from "@/types";
import { FoodImage } from "@/components/ui/food-image";
import { ItemDialog } from "@/components/restaurant/item-dialog";
import { money } from "@/lib/pricing";

export function FoodItemCard({ item, restaurant, onAdded }: { item: MenuItem; restaurant: Restaurant; onAdded?: () => void }) {
  const [open, setOpen] = useState(false);
  return <>
    <button className="food-card" type="button" onClick={() => setOpen(true)}>
      <div className="food-card-image"><FoodImage src={item.image} alt={item.name} sizes="(max-width: 600px) 42vw, 210px" /><span className={`diet-mark${item.isVeg ? " veg" : " nonveg"}`} title={item.isVeg ? "Vegetarian" : "Contains meat"}><i /></span>{item.bestseller && <span className="food-tag"><Star size={11} fill="currentColor" /> HOUSE FAVOURITE</span>}</div>
      <div className="food-card-copy"><div className="food-card-title"><h3>{item.name}</h3>{item.spicy && <Flame size={14} className="spicy-icon" />}</div><strong>{money(item.price)}</strong><p>{item.description}</p><span className="food-add"><Plus size={16} /> Add <ArrowUpRight size={13} /></span></div>
    </button>
    {open && <ItemDialog item={item} restaurant={restaurant} onClose={() => setOpen(false)} onAdded={onAdded} />}
  </>;
}
