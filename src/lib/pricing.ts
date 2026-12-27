import type { CartLine } from "@/types";

export const money = (amount: number) => `₹${Math.round(amount).toLocaleString("en-IN")}`;
export const lineTotal = (line: CartLine) => (line.unitPrice + line.selectedOptions.reduce((sum, option) => sum + option.price, 0)) * line.quantity;

export function couponDiscount(code: string, subtotal: number) {
  const normalized = code.trim().toUpperCase();
  if (normalized === "CRAVE10" && subtotal >= 499) return Math.min(Math.round(subtotal * 0.1), 150);
  if (normalized === "FIRST150" && subtotal >= 699) return 150;
  if (normalized === "SWEET75" && subtotal >= 399) return 75;
  return 0;
}
