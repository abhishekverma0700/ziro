"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bike, Check, Clock3, Headphones, MapPin, MessageCircle, Navigation, PackageCheck, Phone, Star } from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { pastOrders } from "@/data/orders";
import { money } from "@/lib/pricing";
import type { PlacedOrder } from "@/types";

const stages = [
  { title: "Order received", detail: "The kitchen has your note.", icon: <Check size={14} /> },
  { title: "Being made with care", detail: "A little magic is happening in the kitchen.", icon: <PackageCheck size={14} /> },
  { title: "Ready for the road", detail: "Your delivery partner is at the door.", icon: <Bike size={14} /> },
  { title: "On the way to you", detail: "Taking the nicest route, obviously.", icon: <Navigation size={14} /> },
  { title: "At your door", detail: "Time to find a plate. Or don’t.", icon: <Check size={14} /> },
];

export function OrderTracking({ orderId }: { orderId: string }) {
  const { orders } = useCart();
  const toast = useToast();
  const found = orders.find((order) => order.id === orderId) ?? pastOrders.find((order) => order.id === orderId);
  const order: PlacedOrder = found ?? { id: orderId, placedAt: 0, restaurantName: "Maison Mirchi", amount: 895, address: "12, Pali Hill Road, Bandra West, Mumbai", statusStep: 1 };
  const [step, setStep] = useState(order.statusStep);
  const [rating, setRating] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const eta = Math.max(0, 34 - step * 8);

  useEffect(() => {
    if (!orders.some((item) => item.id === orderId)) return;
    const timer = window.setInterval(() => setStep((current) => Math.min(4, current + 1)), 11_000);
    return () => window.clearInterval(timer);
  }, [orderId, orders]);

  return <main className="tracking-page page-wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/profile">Your orders</Link><span>/</span><span>{order.id}</span></div><div className="tracking-heading"><div><p className="eyebrow">THE GOOD THINGS ARE IN MOTION</p><h1>{step >= 4 ? "That was lovely." : "A little closer."}</h1><p>{step >= 4 ? "We hope it was every bit as good as it looked." : "We’ll keep you in the loop while the good stuff makes its way."}</p></div><span className={`tracking-status${step >= 4 ? " delivered" : ""}`}><i />{step >= 4 ? "Delivered" : stages[step].title}</span></div>
    <div className="tracking-layout"><section className="tracking-main"><div className="delivery-map" aria-label="Illustrated delivery map preview"><div className="map-street street-a" /><div className="map-street street-b" /><div className="map-street street-c" /><div className="map-street street-d" /><div className="map-block block-a" /><div className="map-block block-b" /><div className="map-block block-c" /><div className="map-block block-d" /><div className="map-label label-a">PALI HILL</div><div className="map-label label-b">CARTER ROAD</div><svg className="map-route" viewBox="0 0 760 330" preserveAspectRatio="none" aria-hidden="true"><path d="M115 245 C170 225 190 255 250 215 S332 140 385 165 S470 225 518 165 S612 84 663 96" fill="none" stroke="#e96542" strokeWidth="3" strokeDasharray="5 7" strokeLinecap="round" /></svg><motion.div className="map-home-pin" animate={{ y: [0, -4, 0] }} transition={{ duration: 2.4, repeat: Infinity }}><MapPin size={19} fill="currentColor" /><span /></motion.div><motion.div className="map-rider-pin" animate={{ x: [0, 5, 0], y: [0, -2, 0] }} transition={{ duration: 1.7, repeat: Infinity }}><Bike size={17} /></motion.div><div className="map-attribution">A LITTLE MAP PREVIEW · LIVE GPS IN A FUTURE PHASE</div><span className="map-zoom">+</span></div>
      <div className="tracking-progress-card"><div className="tracking-progress-head"><div><p className="eyebrow">ORDER {order.id}</p><h2>{step >= 4 ? "Delivered with care." : stages[step].title}</h2><p>{step >= 4 ? "Hope it made your day a little better." : stages[step].detail}</p></div><div className="tracking-eta"><Clock3 size={16} /><strong>{step >= 4 ? "Here" : `~${eta} min`}</strong><small>{step >= 4 ? "ENJOY" : "ESTIMATED"}</small></div></div><div className="progress-track"><div className="progress-track-fill" style={{ width: `${step * 25}%` }} />{stages.map((stage, index) => <span key={stage.title} className={`progress-stop${index <= step ? " complete" : ""}${index === step ? " current" : ""}`} style={{ left: `${index * 25}%` }}><i>{index < step ? <Check size={12} /> : index === step ? stage.icon : null}</i></span>)}</div><div className="progress-labels"><span>ORDERED</span><span>IN THE KITCHEN</span><span>ON THE WAY</span><span>AT YOUR DOOR</span></div><button className="simulate-update" onClick={() => { setStep((current) => Math.min(4, current + 1)); toast("Your demo order got a little closer"); }}>{step >= 4 ? "See the whole journey" : "Preview next update"} <ArrowUpRight size={14} /></button></div>
      <div className="tracking-timeline-card"><div className="tracking-timeline-head"><div><p className="eyebrow">THE LITTLE MILESTONES</p><h2>Every step, looked after.</h2></div><button className="timeline-toggle" onClick={() => setExpanded((value) => !value)}>{expanded ? "Less detail" : "Full journey"}</button></div><div className="timeline-list">{stages.map((stage, index) => <div className={`timeline-row${index < step ? " done" : ""}${index === step ? " now" : ""}`} key={stage.title}><span className="timeline-icon">{stage.icon}</span><span className="timeline-copy"><strong>{stage.title}</strong><small>{expanded || index <= step ? stage.detail : "We’ll let you know when this happens."}</small></span><span className="timeline-time">{index < step ? `${Math.max(1, step - index) * 6} min ago` : index === step ? "NOW" : "UP NEXT"}</span></div>)}</div></div>
    </section>
    <aside className="tracking-sidebar"><div className="tracking-partner-card"><div className="partner-card-top"><span className="eyebrow">YOUR DELIVERY PARTNER</span><span className="partner-online"><i /> ONLINE</span></div><div className="partner-person"><div className="partner-avatar">KS<span>✳</span></div><div><h3>Kunal S.</h3><p>On two wheels, with care.</p><div className="partner-rating"><Star size={12} fill="currentColor" /> 4.9 <span>·</span> 1,240 kind deliveries</div></div></div><div className="partner-actions"><a href="tel:+919876543210"><Phone size={15} /> Call</a><button onClick={() => toast("Kunal will receive your message in the real app.")}><MessageCircle size={15} /> Message</button></div></div><div className="tracking-order-card"><div className="tracking-order-head"><div><p className="eyebrow">FROM A GOOD PLACE</p><strong>{order.restaurantName}</strong></div><span className="restaurant-monogram">{order.restaurantName.slice(0, 1)}</span></div><div className="tracking-order-address"><MapPin size={15} /><span>{order.address}</span></div><div className="tracking-order-total"><span>Order total</span><strong>{money(order.amount)}</strong></div><button className="receipt-button" onClick={() => toast(`Order ${order.id} · ${money(order.amount)}`)}>View order details <ArrowUpRight size={14} /></button></div><div className="tracking-help"><Headphones size={17} /><span><strong>We’re right here.</strong><small>Need a hand with anything?</small></span><button aria-label="Contact support" onClick={() => toast("Support is available in the ZIOR app demo.")}><ArrowUpRight size={16} /></button></div>{step >= 4 && <div className="rating-card"><p className="eyebrow">HOW DID WE DO?</p><h3>A little love goes a long way.</h3><div className="rating-stars">{[1, 2, 3, 4, 5].map((value) => <button key={value} aria-label={`Rate ${value} stars`} onClick={() => { setRating(value); toast(`Thanks for the ${value}-star love`); }}><Star size={21} fill={rating >= value ? "currentColor" : "none"} /></button>)}</div></div>}</aside></div>
  </main>;
}
