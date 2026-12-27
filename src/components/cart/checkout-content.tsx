"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, Clock3, CreditCard, Home, MapPin, Smartphone, Wallet } from "lucide-react";
import { useCart } from "@/context/cart-context";
import { findRestaurant } from "@/data/restaurants";
import { calculateCart } from "@/lib/cart-calculations";
import { money } from "@/lib/pricing";

export function CheckoutContent() {
  const { lines, coupon, location, note, setNote, placeOrder, addresses } = useCart();
  const router = useRouter();
  const [addressId, setAddressId] = useState("home");
  const [phone, setPhone] = useState("+91 98765 43210");
  const [payment, setPayment] = useState("upi");
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState("");
  const totals = calculateCart(lines, coupon);
  const restaurant = lines[0] ? findRestaurant(lines[0].restaurantSlug) : undefined;
  const address = addresses.find((item) => item.id === addressId) ?? addresses[0];

  function submitOrder() {
    if (!lines.length) return;
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) { setError("Add a valid phone number so your delivery partner can reach you."); return; }
    setError(""); setPlacing(true);
    window.setTimeout(() => { const order = placeOrder(restaurant?.name ?? "ZIOR kitchen", totals.total, `${address.line1}, ${address.line2}`); router.push(`/orders/${order.id}?new=1`); }, 650);
  }

  if (!lines.length) return <main className="checkout-page page-wrap"><div className="checkout-empty"><span className="eyebrow">ONE LAST THING</span><h1>Your bag is waiting for a good idea.</h1><p>Find something lovely, then we’ll take it from there.</p><Link className="button button-primary" href="/discover">Find your meal <ArrowRight size={16} /></Link></div></main>;

  return <main className="checkout-page page-wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/cart">Your bag</Link><span>/</span><span>Checkout</span></div><div className="checkout-heading"><div><p className="eyebrow">THE LAST FEW DETAILS</p><h1>Make it <em>yours.</em></h1><p>Good food is nearly at your door.</p></div><div className="checkout-step"><span className="step-done"><Check size={13} /></span><span className="step-line" /><span className="step-current">02</span><small>CHECKOUT</small></div></div>
    <div className="checkout-layout"><section className="checkout-form">
      <div className="checkout-block"><div className="checkout-block-head"><span className="block-number">01</span><div><h2>Where should we find you?</h2><p>Pick a saved spot or keep it close to home.</p></div><MapPin size={18} /></div><div className="address-options">{addresses.map((item) => <button className={`address-option${addressId === item.id ? " selected" : ""}`} key={item.id} onClick={() => setAddressId(item.id)}><span className="address-radio">{addressId === item.id && <i />}</span><span className="address-icon">{item.id === "home" ? <Home size={16} /> : <MapPin size={16} />}</span><span className="address-text"><span><strong>{item.label}</strong><small>{item.name}</small></span><em>{item.line1}<br />{item.line2}</em></span>{addressId === item.id && <span className="default-tag">SELECTED</span>}</button>)}</div><Link className="add-address" href="/profile?tab=addresses"><span>+</span> Add another address <small>Edit saved places</small></Link></div>
      <div className="checkout-block"><div className="checkout-block-head"><span className="block-number">02</span><div><h2>A number for the handoff.</h2><p>Only used if your delivery partner needs you.</p></div><Smartphone size={18} /></div><label className="field-label" htmlFor="phone">MOBILE NUMBER</label><div className="phone-field"><span>+91</span><input id="phone" inputMode="tel" value={phone.replace(/^\+91\s?/, "")} onChange={(event) => setPhone(`+91 ${event.target.value}`)} /></div></div>
      <div className="checkout-block"><div className="checkout-block-head"><span className="block-number">03</span><div><h2>Anything we should know?</h2><p>A small note for the kitchen or delivery partner.</p></div><span className="note-icon">✳</span></div><label className="field-label" htmlFor="checkout-note">DELIVERY INSTRUCTIONS</label><textarea className="checkout-textarea" id="checkout-note" value={note} onChange={(event) => setNote(event.target.value)} rows={3} placeholder="Gate code, landmark, please ring the bell…" /></div>
      <div className="checkout-block"><div className="checkout-block-head"><span className="block-number">04</span><div><h2>How would you like to pay?</h2><p>This is a demo checkout. No real payment will be collected.</p></div><Wallet size={18} /></div><div className="payment-options">{[{ id: "upi", title: "UPI", info: "GPay, PhonePe, Paytm", icon: <Smartphone size={17} /> }, { id: "card", title: "Card", info: "Credit or debit card", icon: <CreditCard size={17} /> }, { id: "cash", title: "Pay on delivery", info: "Cash at your door", icon: <Wallet size={17} /> }].map((item) => <button type="button" key={item.id} className={`payment-option${payment === item.id ? " selected" : ""}`} onClick={() => setPayment(item.id)}><span className="address-radio">{payment === item.id && <i />}</span><span className="payment-icon">{item.icon}</span><span><strong>{item.title}</strong><small>{item.info}</small></span>{payment === item.id && <span className="selected-tick"><Check size={13} /></span>}</button>)}</div></div>
    </section>
    <aside className="checkout-summary"><div className="checkout-summary-head"><div><p className="eyebrow">YOUR TABLE IS SET</p><h2>Order details</h2></div><span className="checkout-time"><Clock3 size={14} /> {restaurant?.deliveryMins}–{(restaurant?.deliveryMins ?? 25) + 8} min</span></div><div className="checkout-restaurant"><span className="restaurant-monogram">{restaurant?.name.slice(0, 1)}</span><div><strong>{restaurant?.name}</strong><small>{lines.reduce((sum, line) => sum + line.quantity, 0)} items · {location}</small></div></div><div className="checkout-order-lines">{lines.map((line) => <div className="checkout-order-line" key={line.key}><span><b>{line.quantity}×</b> {line.name}</span><strong>{money((line.unitPrice + line.selectedOptions.reduce((sum, option) => sum + option.price, 0)) * line.quantity)}</strong></div>)}</div><div className="price-lines"><div><span>Item total</span><strong>{money(totals.subtotal)}</strong></div><div><span>Delivery</span><strong>{totals.deliveryFee === 0 ? "Free" : money(totals.deliveryFee)}</strong></div><div><span>Packaging & taxes</span><strong>{money(totals.packingFee + totals.taxes)}</strong></div>{totals.discount > 0 && <div className="discount-line"><span>Offer · {coupon}</span><strong>−{money(totals.discount)}</strong></div>}</div><div className="summary-total"><span>To pay</span><strong>{money(totals.total)}</strong></div><div className="delivery-address-preview"><MapPin size={15} /><span><small>DELIVERING TO</small><strong>{address.line1}, {address.line2}</strong></span></div>{error && <p className="form-error">{error}</p>}<button className="button button-primary button-full place-order-button" type="button" disabled={placing} onClick={submitOrder}>{placing ? <><span className="button-spinner" /> Setting the table…</> : <>Place demo order <ArrowRight size={17} /></>}</button><p className="checkout-safe"><Check size={13} /> No charge will be made. This is just a little preview.</p><Link href="/cart" className="edit-bag"><ArrowLeft size={14} /> Back to your bag</Link></aside></div>
  </main>;
}
