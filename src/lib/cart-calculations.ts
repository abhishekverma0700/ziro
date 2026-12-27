import { findRestaurant } from "@/data/restaurants";
import { couponDiscount, lineTotal } from "@/lib/pricing";
import type { CartLine } from "@/types";

export function calculateCart(lines: CartLine[], coupon: string) {
  const subtotal = lines.reduce((sum, line) => sum + lineTotal(line), 0);
  const restaurant = lines[0] ? findRestaurant(lines[0].restaurantSlug) : undefined;
  const deliveryFee = subtotal === 0 ? 0 : restaurant?.deliveryFee ?? 25;
  const packingFee = subtotal === 0 ? 0 : 12;
  const taxes = Math.round((subtotal + packingFee) * 0.05);
  const discount = coupon ? couponDiscount(coupon, subtotal) : 0;
  return { subtotal, deliveryFee, packingFee, taxes, discount, total: Math.max(0, subtotal + deliveryFee + packingFee + taxes - discount) };
}
