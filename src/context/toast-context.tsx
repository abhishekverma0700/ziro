"use client";

import { createContext, useCallback, useContext, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, X } from "lucide-react";

const ToastContext = createContext<(message: string) => void>(() => undefined);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [message, setMessage] = useState("");
  const notify = useCallback((next: string) => {
    setMessage(next);
    window.setTimeout(() => setMessage((current) => current === next ? "" : current), 2600);
  }, []);
  return <ToastContext.Provider value={notify}>
    {children}
    <div className="toast-stack" aria-live="polite">
      <AnimatePresence>{message && <motion.div className="toast" initial={{ opacity: 0, y: 14, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 8 }} transition={{ duration: .24 }}><span className="toast-icon"><Check size={15} /></span>{message}<button type="button" aria-label="Dismiss notification" onClick={() => setMessage("")}><X size={15} /></button></motion.div>}</AnimatePresence>
    </div>
  </ToastContext.Provider>;
}

export const useToast = () => useContext(ToastContext);
