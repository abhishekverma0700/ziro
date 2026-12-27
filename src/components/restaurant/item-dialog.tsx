"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Minus, Plus, X } from "lucide-react";
import type { MenuItem, Restaurant } from "@/types";
import { FoodImage } from "@/components/ui/food-image";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { money } from "@/lib/pricing";

export function ItemDialog({ item, restaurant, onClose, onAdded }: { item: MenuItem; restaurant: Restaurant; onClose: () => void; onAdded?: () => void }) {
  const [quantity, setQuantity] = useState(1);
  const [selected, setSelected] = useState<Record<string, string>>(() => Object.fromEntries((item.customizations ?? []).filter((group) => group.required).map((group) => [group.id, group.options[0]?.id ?? ""])));
  const [conflict, setConflict] = useState(false);
  const { addItem, lines } = useCart();
  const toast = useToast();
  const options = useMemo(() => (item.customizations ?? []).flatMap((group) => { const option = group.options.find((choice) => choice.id === selected[group.id]); return option ? [{ label: option.label, price: option.price }] : []; }), [item.customizations, selected]);
  const price = item.price + options.reduce((sum, option) => sum + option.price, 0);

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) { if (event.key === "Escape") onClose(); }
    window.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", closeOnEscape); document.body.style.overflow = ""; };
  }, [onClose]);

  function add(replace = false) {
    const line = { key: `${item.id}:${options.map((option) => option.label).join("|")}`, itemId: item.id, restaurantSlug: restaurant.slug, restaurantName: restaurant.name, name: item.name, description: item.description, image: item.image, isVeg: item.isVeg, unitPrice: item.price, quantity, selectedOptions: options };
    const result = addItem(line, replace);
    if (result === "different-restaurant") { setConflict(true); return; }
    toast(`${item.name} added to your bag`);
    onAdded?.();
    onClose();
  }

  const currentRestaurant = lines[0]?.restaurantName;
  return <AnimatePresence><div className="modal-root" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}><motion.div className="modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} /><motion.section className="item-modal" role="dialog" aria-modal="true" aria-labelledby="item-modal-title" initial={{ opacity: 0, y: 24, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12, scale: .98 }} transition={{ type: "spring", damping: 26, stiffness: 260 }}>
    <button className="icon-button modal-close" type="button" onClick={onClose} aria-label="Close item details"><X size={19} /></button>
    <div className="modal-image"><FoodImage src={item.image} alt={item.name} sizes="(max-width: 660px) 100vw, 560px" priority /></div>
    <div className="modal-content"><div className="food-title-lockup"><span className={`diet-mark${item.isVeg ? " veg" : " nonveg"}`}><i /></span><p className="eyebrow">FROM {restaurant.name.toUpperCase()}</p></div><h2 id="item-modal-title">{item.name}</h2><p className="modal-description">{item.description}</p>
      {(item.customizations ?? []).map((group) => <fieldset className="choice-group" key={group.id}><legend>{group.name}{group.required && <span>Required</span>}</legend>{group.options.map((option) => <label className="choice-row" key={option.id}><span>{option.label}{option.price > 0 && <small> + {money(option.price)}</small>}</span><input type="radio" name={`${item.id}-${group.id}`} checked={selected[group.id] === option.id} onChange={() => setSelected((current) => ({ ...current, [group.id]: option.id }))} /><span className="radio-custom">{selected[group.id] === option.id && <Check size={12} />}</span></label>)}</fieldset>)}
      {conflict && <div className="cart-conflict"><p>Your bag has items from <strong>{currentRestaurant}</strong>.</p><button className="text-link" type="button" onClick={() => add(true)}>Start a new bag here <span>→</span></button></div>}
      <div className="modal-bottom"><div className="quantity-stepper"><button type="button" aria-label="Decrease quantity" onClick={() => setQuantity((value) => Math.max(1, value - 1))}><Minus size={15} /></button><span>{quantity}</span><button type="button" aria-label="Increase quantity" onClick={() => setQuantity((value) => value + 1)}><Plus size={15} /></button></div><button className="button button-primary modal-add" type="button" onClick={() => add()}><span>Add to bag</span><strong>{money(price * quantity)}</strong></button></div>
    </div>
  </motion.section></div></AnimatePresence>;
}
