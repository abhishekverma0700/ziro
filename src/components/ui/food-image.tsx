"use client";

import { useState } from "react";
import Image from "next/image";

const fallbackImage = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80";

export function FoodImage({ src, alt, className = "", priority = false, sizes = "(max-width: 720px) 90vw, 420px" }: { src: string; alt: string; className?: string; priority?: boolean; sizes?: string }) {
  const [failedSource, setFailedSource] = useState<string | null>(null);
  const imageSource = failedSource === src ? fallbackImage : src;
  return <Image src={imageSource} alt={alt} fill priority={priority} sizes={sizes} className={`food-image ${className}`} onError={() => setFailedSource(src)} />;
}
