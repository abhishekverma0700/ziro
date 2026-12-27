"use client";

import { CartProvider } from "@/context/cart-context";
import { ToastProvider } from "@/context/toast-context";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return <CartProvider><ToastProvider>{children}</ToastProvider></CartProvider>;
}
