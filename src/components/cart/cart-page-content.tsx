"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ChevronRight, CircleHelp, Minus, Plus, ShieldCheck, Tag, Trash2 } from "lucide-react";
import { FoodImage } from "@/components/ui/food-image";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { calculateCart } from "@/lib/cart-calculations";
import { money } from "@/lib/pricing";
import { findRestaurant } from "@/data/restaurants";

export function CartPageContent() {
  const { lines, updateQuantity, removeItem, coupon, setCoupon, location, note, setNote } = useCart();
  const [couponInput, setCouponInput] = useState(coupon);
  const [couponMessage, setCouponMessage] = useState("");
  const toast = useToast();
  const totals = calculateCart(lines, coupon);
  const restaurant = lines[0] ? findRestaurant(lines[0].restaurantSlug) : undefined;

  function applyCoupon() {
    const code = couponInput.trim().toUpperCase();
    if (!code) { setCoupon(""); setCouponMessage(""); return; }
    if (!totals.subtotal) { setCouponMessage("Add something delicious to your bag first."); return; }
    if (code === "FIRST150" && totals.subtotal < 699) { setCouponMessage(`Add ${money(699 - totals.subtotal)} more to unlock this one.`); return; }
    if (code === "CRAVE10" && totals.subtotal < 499) { setCouponMessage(`Add ${money(499 - totals.subtotal)} more to unlock this one.`); return; }
    if (code === "SWEET75" && totals.subtotal < 399) { setCouponMessage(`Add ${money(399 - totals.subtotal)} more to unlock this one.`); return; }
    if (!["FIRST150", "CRAVE10", "SWEET75"].includes(code)) { setCouponMessage("That code didn’t work. Try FIRST150, CRAVE10 or SWEET75."); return; }
    setCoupon(code); setCouponMessage(`${code} is on. A little something off your total.`); toast("Your offer has been applied");
  }

  if (!lines.length) return <main className="cart-page page-wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Your bag</span></div><div className="empty-cart"><div className="empty-cart-art"><div className="empty-bag"><Tag size={31} /></div><span className="empty-orbit orbit-one" /><span className="empty-orbit orbit-two" /><span className="empty-spark">✳</span></div><p className="eyebrow">THE GOOD STUFF STARTS HERE</p><h1>Your bag’s feeling <em>a little light.</em></h1><p>There’s a table somewhere with your name on it. Let’s find it.</p><Link href="/discover" className="button button-primary button-large">Explore the neighbourhood <ArrowRight size={18} /></Link><Link href="/" className="back-home"><ArrowLeft size={14} /> Back home</Link></div></main>;

  return <main className="cart-page page-wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Your bag</span></div><div className="cart-heading"><div><p className="eyebrow">GOOD THINGS, GATHERED</p><h1>Your bag<span className="brand-period">.</span></h1><p>{lines.reduce((sum, line) => sum + line.quantity, 0)} delicious things from {restaurant?.name}</p></div><Link className="back-to-menu" href={`/restaurants/${restaurant?.slug}`}><ArrowLeft size={15} /> Add another dish</Link></div>
    <div className="cart-layout"><section className="cart-items-panel"><div className="cart-restaurant-head"><span className="restaurant-monogram">{restaurant?.name.slice(0, 1)}</span><div><strong>{restaurant?.name}</strong><small><span className="online-dot" /> Delivering to {location}</small></div><Link href={`/restaurants/${restaurant?.slug}`} className="text-link">Menu <ChevronRight size={15} /></Link></div>
      {lines.map((line) => <article className="cart-line" key={line.key}><div className="cart-line-photo"><FoodImage src={line.image} alt="" sizes="100px" /></div><div className="cart-line-info"><span className={`diet-mark${line.isVeg ? " veg" : " nonveg"}`}><i /></span><h3>{line.name}</h3><p>{line.selectedOptions.length ? line.selectedOptions.map((option) => option.label).join(" · ") : "Made just the way they do it."}</p><button type="button" className="remove-line" onClick={() => { removeItem(line.key); toast("Removed from your bag"); }}><Trash2 size={13} /> Remove</button></div><div className="cart-line-controls"><div className="quantity-stepper"><button type="button" onClick={() => updateQuantity(line.key, line.quantity - 1)} aria-label={`Decrease ${line.name}`}><Minus size={14} /></button><span>{line.quantity}</span><button type="button" onClick={() => updateQuantity(line.key, line.quantity + 1)} aria-label={`Increase ${line.name}`}><Plus size={14} /></button></div><strong>{money((line.unitPrice + line.selectedOptions.reduce((sum, option) => sum + option.price, 0)) * line.quantity)}</strong></div></article>)}
      <div className="cart-note"><div className="cart-note-icon"><CircleHelp size={17} /></div><div><strong>A small note for the kitchen</strong><textarea aria-label="Delivery or kitchen note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="Allergies, extra napkins, a little less chilli…" rows={2} /></div></div>
      <div className="cart-promise"><ShieldCheck size={17} /><span>Freshly made, thoughtfully packed, and looked after all the way to you.</span></div>
    </section>
    <aside className="order-summary"><div className="summary-title"><div><p className="eyebrow">THE NUMBERS, NICELY</p><h2>Order summary</h2></div><span className="summary-count">{lines.reduce((sum, line) => sum + line.quantity, 0)} items</span></div>
      <div className="coupon-entry"><div className="coupon-label"><Tag size={15} /> A little offer?</div><div className="coupon-input-wrap"><input value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="Enter a code" aria-label="Coupon code" /><button onClick={applyCoupon}>Apply</button></div>{couponMessage && <p className={coupon ? "coupon-success" : "coupon-feedback"}>{coupon && <Check size={13} />}{couponMessage}</p>}{!coupon && <button type="button" className="suggest-coupon" onClick={() => { setCouponInput("FIRST150"); }}><span>FIRST150</span><small>₹150 off above ₹699</small><ChevronRight size={14} /></button>}</div>
      <div className="price-lines"><div><span>Item total</span><strong>{money(totals.subtotal)}</strong></div><div><span>Delivery fee <small>· {restaurant?.deliveryMins} min away</small></span><strong>{totals.deliveryFee === 0 ? "Free" : money(totals.deliveryFee)}</strong></div><div><span>Packaging</span><strong>{money(totals.packingFee)}</strong></div><div><span>Taxes</span><strong>{money(totals.taxes)}</strong></div>{totals.discount > 0 && <div className="discount-line"><span>Offer · {coupon}</span><strong>−{money(totals.discount)}</strong></div>}</div>
      <div className="summary-total"><span>To pay</span><strong>{money(totals.total)}</strong></div><Link href="/checkout" className="button button-primary button-full">Continue to checkout <ArrowRight size={17} /></Link><p className="secure-note"><ShieldCheck size={13} /> Safe, secure and all yours.</p>
    </aside></div>
  </main>;
}
