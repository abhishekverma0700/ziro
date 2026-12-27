import type { Address, PlacedOrder } from "@/types";

export const pastOrders: PlacedOrder[] = [
  { id: "ZI-240518", placedAt: new Date("2026-12-22T13:10:00+05:30").getTime(), restaurantName: "Filter Coffee House", amount: 485, address: "Bandra West, Mumbai", statusStep: 4 },
  { id: "ZI-240406", placedAt: new Date("2026-12-18T20:20:00+05:30").getTime(), restaurantName: "Maison Mirchi", amount: 895, address: "Bandra West, Mumbai", statusStep: 4 },
];

export const savedAddresses: Address[] = [
  { id: "home", label: "Home", name: "Aarav Mehta", line1: "12, Pali Hill Road", line2: "Bandra West, Mumbai 400050", phone: "+91 98765 43210" },
  { id: "work", label: "Studio", name: "Aarav Mehta", line1: "Level 4, Maker Maxity", line2: "Bandra Kurla Complex, Mumbai 400051", phone: "+91 98765 43210" },
];
