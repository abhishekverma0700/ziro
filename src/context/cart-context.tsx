"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Address, CartLine, PlacedOrder, ProfilePreferences } from "@/types";
import { savedAddresses } from "@/data/orders";

type CartContextValue = {
  lines: CartLine[];
  favorites: string[];
  location: string;
  coupon: string;
  note: string;
  addresses: Address[];
  profileName: string;
  preferences: ProfilePreferences;
  orders: PlacedOrder[];
  hydrated: boolean;
  itemCount: number;
  addItem: (line: CartLine, replace?: boolean) => "added" | "different-restaurant";
  updateQuantity: (key: string, quantity: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  toggleFavorite: (slug: string) => void;
  setLocation: (value: string) => void;
  setCoupon: (value: string) => void;
  setNote: (value: string) => void;
  addAddress: (address: Address) => void;
  setProfileName: (value: string) => void;
  setPreference: (key: keyof ProfilePreferences, value: boolean) => void;
  placeOrder: (restaurantName: string, amount: number, address: string) => PlacedOrder;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "zior-demo-state-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [location, setLocationState] = useState("Bandra West");
  const [coupon, setCouponState] = useState("");
  const [note, setNoteState] = useState("");
  const [addresses, setAddresses] = useState<Address[]>(savedAddresses);
  const [profileName, setProfileNameState] = useState("Aarav Mehta");
  const [preferences, setPreferences] = useState<ProfilePreferences>({ orderUpdates: true, emailUpdates: true, vegOnly: false });
  const [orders, setOrders] = useState<PlacedOrder[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<{ lines: CartLine[]; favorites: string[]; location: string; coupon: string; note: string; addresses: Address[]; profileName: string; preferences: ProfilePreferences; orders: PlacedOrder[] }>;
        // eslint-disable-next-line react-hooks/set-state-in-effect -- hydrate the client-only demo state from localStorage after SSR.
        setLines(parsed.lines ?? []);
        setFavorites(parsed.favorites ?? []);
        setLocationState(parsed.location ?? "Bandra West");
        setCouponState(parsed.coupon ?? "");
        setNoteState(parsed.note ?? "");
        setAddresses(parsed.addresses ?? savedAddresses);
        setProfileNameState(parsed.profileName ?? "Aarav Mehta");
        setPreferences(parsed.preferences ?? { orderUpdates: true, emailUpdates: true, vegOnly: false });
        setOrders(parsed.orders ?? []);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE_KEY, JSON.stringify({ lines, favorites, location, coupon, note, addresses, profileName, preferences, orders }));
  }, [lines, favorites, location, coupon, note, addresses, profileName, preferences, orders, hydrated]);

  const addItem = useCallback((line: CartLine, replace = false) => {
    const currentRestaurant = lines[0]?.restaurantSlug;
    if (currentRestaurant && currentRestaurant !== line.restaurantSlug && !replace) return "different-restaurant" as const;
    setLines((current) => {
      const base = currentRestaurant !== line.restaurantSlug ? [] : current;
      const existing = base.find((item) => item.key === line.key);
      return existing ? base.map((item) => item.key === line.key ? { ...item, quantity: item.quantity + line.quantity } : item) : [...base, line];
    });
    setCouponState("");
    return "added" as const;
  }, [lines]);

  const updateQuantity = useCallback((key: string, quantity: number) => setLines((current) => quantity < 1 ? current.filter((line) => line.key !== key) : current.map((line) => line.key === key ? { ...line, quantity } : line)), []);
  const removeItem = useCallback((key: string) => setLines((current) => current.filter((line) => line.key !== key)), []);
  const clearCart = useCallback(() => { setLines([]); setCouponState(""); }, []);
  const toggleFavorite = useCallback((slug: string) => setFavorites((current) => current.includes(slug) ? current.filter((item) => item !== slug) : [...current, slug]), []);
  const setLocation = useCallback((value: string) => setLocationState(value), []);
  const setCoupon = useCallback((value: string) => setCouponState(value), []);
  const setNote = useCallback((value: string) => setNoteState(value), []);
  const addAddress = useCallback((address: Address) => setAddresses((current) => [address, ...current]), []);
  const setProfileName = useCallback((value: string) => setProfileNameState(value), []);
  const setPreference = useCallback((key: keyof ProfilePreferences, value: boolean) => setPreferences((current) => ({ ...current, [key]: value })), []);
  const placeOrder = useCallback((restaurantName: string, amount: number, address: string) => {
    const order: PlacedOrder = { id: `ZI-${Date.now().toString().slice(-6)}`, placedAt: Date.now(), restaurantName, amount, address, statusStep: 0 };
    setOrders((current) => [order, ...current]);
    setLines([]);
    setCouponState(""); setNoteState("");
    return order;
  }, []);

  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);
  const value = useMemo(() => ({ lines, favorites, location, coupon, note, addresses, profileName, preferences, orders, hydrated, itemCount, addItem, updateQuantity, removeItem, clearCart, toggleFavorite, setLocation, setCoupon, setNote, addAddress, setProfileName, setPreference, placeOrder }), [lines, favorites, location, coupon, note, addresses, profileName, preferences, orders, hydrated, itemCount, addItem, updateQuantity, removeItem, clearCart, toggleFavorite, setLocation, setCoupon, setNote, addAddress, setProfileName, setPreference, placeOrder]);
  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const value = useContext(CartContext);
  if (!value) throw new Error("useCart must be used inside CartProvider");
  return value;
}
