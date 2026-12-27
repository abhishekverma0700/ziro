"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Bell, Check, ChevronRight, CircleHelp, Heart, House, MapPin, MessageCircle, Plus, ShieldCheck, UserRound, X } from "lucide-react";
import { motion } from "framer-motion";
import { RestaurantCard } from "@/components/restaurant/restaurant-card";
import { useCart } from "@/context/cart-context";
import { useToast } from "@/context/toast-context";
import { pastOrders } from "@/data/orders";
import { restaurants } from "@/data/restaurants";
import { money } from "@/lib/pricing";
import type { Address } from "@/types";

const tabs = [{ id: "orders", label: "Orders", icon: <MessageCircle size={16} /> }, { id: "favourites", label: "Favourites", icon: <Heart size={16} /> }, { id: "addresses", label: "Addresses", icon: <MapPin size={16} /> }, { id: "settings", label: "Settings", icon: <UserRound size={16} /> }];

export function ProfileContent({ initialTab = "orders" }: { initialTab?: string }) {
  const { favorites, orders, profileName, setProfileName, addresses, addAddress, preferences, setPreference } = useCart();
  const [tab, setTab] = useState(tabs.some((item) => item.id === initialTab) ? initialTab : "orders");
  const [selectedAddress, setSelectedAddress] = useState("home");
  const [editingName, setEditingName] = useState(false);
  const [addressOpen, setAddressOpen] = useState(false);
  const [nameDraft, setNameDraft] = useState(profileName);
  const [addressDraft, setAddressDraft] = useState({ label: "", line1: "", line2: "", phone: "" });
  const toast = useToast();
  const savedRestaurants = restaurants.filter((restaurant) => favorites.includes(restaurant.slug));
  const allOrders = [...orders, ...pastOrders];

  function saveAddress() {
    if (!addressDraft.label.trim() || !addressDraft.line1.trim() || !addressDraft.line2.trim() || addressDraft.phone.replace(/\D/g, "").length < 10) {
      toast("Add a name, address and valid phone number first");
      return;
    }
    const address: Address = { id: `address-${Date.now()}`, label: addressDraft.label.trim(), name: profileName, line1: addressDraft.line1.trim(), line2: addressDraft.line2.trim(), phone: addressDraft.phone.trim() };
    addAddress(address);
    setSelectedAddress(address.id);
    setAddressOpen(false);
    toast("Your new address is saved");
  }

  return <main className="profile-page page-wrap"><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>Your corner</span></div><div className="profile-top"><div className="profile-person"><div className="profile-avatar">{profileName.split(" ").map((part) => part[0]).slice(0, 2).join("")}<span className="avatar-spark">✳</span></div><div><p className="eyebrow">A SEAT WITH YOUR NAME ON IT</p><h1>{profileName}<span className="brand-period">.</span></h1><p>Member since the very good beginning · Mumbai</p></div></div><button className="profile-edit" onClick={() => { setNameDraft(profileName); setEditingName(true); }}>Edit your details <ArrowUpRight size={15} /></button></div>
    <div className="profile-layout"><aside className="profile-sidebar"><div className="profile-side-overline">YOUR ZIOR</div>{tabs.map((item) => <button key={item.id} className={`profile-tab${tab === item.id ? " active" : ""}`} onClick={() => setTab(item.id)}>{item.icon}<span>{item.label}</span>{item.id === "orders" && <small>{allOrders.length}</small>}{item.id === "favourites" && <small>{savedRestaurants.length}</small>}</button>)}<div className="profile-sidebar-bottom"><ShieldCheck size={16} /><span>Your details stay<br />yours. Always.</span></div></aside>
      <section className="profile-main" aria-live="polite">
        {tab === "orders" && <div className="profile-panel"><div className="profile-panel-heading"><div><p className="eyebrow">THE GOOD TIMES</p><h2>Your orders</h2><p>All the lovely things you’ve sent for.</p></div><span className="profile-panel-count">{allOrders.length} orders</span></div>{allOrders.length ? <div className="order-history-list">{allOrders.map((order) => <article className="order-history-card" key={order.id}><div className="order-history-icon">{order.restaurantName.slice(0, 1)}</div><div className="order-history-copy"><div className="order-history-title"><strong>{order.restaurantName}</strong><span className={order.statusStep < 4 ? "order-active-tag" : "order-delivered-tag"}>{order.statusStep < 4 ? "ON ITS WAY" : "DELIVERED"}</span></div><p>{new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })} · {money(order.amount)}</p><small>{order.id} · {order.address}</small></div><Link href={`/orders/${order.id}`} aria-label={`View order ${order.id}`}><ChevronRight size={18} /></Link></article>)}</div> : <EmptyPanel icon={<MessageCircle size={20} />} title="The first one’s always special." detail="When you order something lovely, it’ll show up here." action="Find a table" href="/discover" />}</div>}

        {tab === "favourites" && <div className="profile-panel"><div className="profile-panel-heading"><div><p className="eyebrow">THE ONES YOU KEEP CLOSE</p><h2>Your favourites</h2><p>Good places, saved for a good day.</p></div><span className="profile-panel-count">{savedRestaurants.length} places</span></div>{savedRestaurants.length ? <div className="restaurant-grid profile-favourites">{savedRestaurants.map((restaurant, index) => <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />)}</div> : <EmptyPanel icon={<Heart size={20} />} title="A little room for love." detail="Tap the heart on a restaurant to keep it close." action="Explore restaurants" href="/discover" />}</div>}

        {tab === "addresses" && <div className="profile-panel"><div className="profile-panel-heading"><div><p className="eyebrow">A FEW GOOD PLACES</p><h2>Your addresses</h2><p>So the good things know where to find you.</p></div><button className="small-outline-button" onClick={() => { setAddressDraft({ label: "", line1: "", line2: "", phone: "" }); setAddressOpen(true); }}><Plus size={14} /> Add address</button></div><div className="saved-address-list">{addresses.map((address) => <button className={`saved-address${selectedAddress === address.id ? " selected" : ""}`} key={address.id} onClick={() => { setSelectedAddress(address.id); toast(`${address.label} is your selected address`); }}><span className="saved-address-icon">{address.id === "home" ? <House size={18} /> : <MapPin size={18} />}</span><span className="saved-address-info"><span><strong>{address.label}</strong>{selectedAddress === address.id && <em>SELECTED</em>}</span><small>{address.name}</small><small>{address.line1}, {address.line2}</small><small>{address.phone}</small></span><ChevronRight size={17} /></button>)}</div></div>}

        {tab === "settings" && <div className="profile-panel"><div className="profile-panel-heading"><div><p className="eyebrow">THE LITTLE DETAILS</p><h2>Your settings</h2><p>Make ZIOR feel a bit more like your kind of good.</p></div></div><div className="settings-list"><SettingToggle icon={<Bell size={17} />} title="Order updates" detail="The lovely little updates from kitchen to doorstep." checked={preferences.orderUpdates} onChange={() => setPreference("orderUpdates", !preferences.orderUpdates)} /><SettingToggle icon={<MessageCircle size={17} />} title="Notes from ZIOR" detail="Occasional new places, good offers, no noise." checked={preferences.emailUpdates} onChange={() => setPreference("emailUpdates", !preferences.emailUpdates)} /><SettingToggle icon={<Heart size={17} />} title="Vegetarian-first picks" detail="Bring the green things a little closer." checked={preferences.vegOnly} onChange={() => setPreference("vegOnly", !preferences.vegOnly)} /></div><p className="settings-privacy"><ShieldCheck size={15} /> Your demo preferences are saved on this device.</p><button className="support-link support-button" onClick={() => toast("ZIOR support will be connected in the next phase.")}><CircleHelp size={16} /> Need a hand? Talk to a human. <ArrowUpRight size={15} /></button></div>}
      </section>
    </div>
    {editingName && <div className="modal-root" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setEditingName(false); }}><motion.div className="modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} /><motion.div className="name-modal" role="dialog" aria-modal="true" aria-labelledby="edit-name-title" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><button className="icon-button modal-close" aria-label="Close" onClick={() => setEditingName(false)}><X size={18} /></button><p className="eyebrow">A LITTLE INTRODUCTION</p><h2 id="edit-name-title">What should we call you?</h2><input value={nameDraft} onChange={(event) => setNameDraft(event.target.value)} aria-label="Your name" /><button className="button button-primary button-full" onClick={() => { if (nameDraft.trim()) { setProfileName(nameDraft.trim()); setEditingName(false); toast("Your details are looking lovely"); } }}>Save details <ArrowUpRight size={16} /></button></motion.div></div>}
    {addressOpen && <div className="modal-root" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setAddressOpen(false); }}><motion.div className="modal-scrim" initial={{ opacity: 0 }} animate={{ opacity: 1 }} /><motion.div className="name-modal address-modal" role="dialog" aria-modal="true" aria-labelledby="add-address-title" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}><button className="icon-button modal-close" aria-label="Close" onClick={() => setAddressOpen(false)}><X size={18} /></button><p className="eyebrow">A NEW GOOD PLACE</p><h2 id="add-address-title">Where should we find you?</h2><div className="address-form"><label>ADDRESS NAME<input value={addressDraft.label} onChange={(event) => setAddressDraft((current) => ({ ...current, label: event.target.value }))} placeholder="Home, work, somewhere lovely" /></label><label>YOUR NAME<input value={profileName} readOnly /></label><label>STREET & BUILDING<input value={addressDraft.line1} onChange={(event) => setAddressDraft((current) => ({ ...current, line1: event.target.value }))} placeholder="Flat, building, street" /></label><label>AREA & PINCODE<input value={addressDraft.line2} onChange={(event) => setAddressDraft((current) => ({ ...current, line2: event.target.value }))} placeholder="Neighbourhood, city, pincode" /></label><label>PHONE<input value={addressDraft.phone} onChange={(event) => setAddressDraft((current) => ({ ...current, phone: event.target.value }))} placeholder="+91 98765 43210" inputMode="tel" /></label></div><button className="button button-primary button-full" onClick={saveAddress}>Save address <Check size={16} /></button></motion.div></div>}
  </main>;
}

function SettingToggle({ icon, title, detail, checked, onChange }: { icon: React.ReactNode; title: string; detail: string; checked: boolean; onChange: () => void }) {
  return <button className="settings-row" onClick={onChange} aria-pressed={checked}><span className="settings-icon">{icon}</span><span><strong>{title}</strong><small>{detail}</small></span><span className={`toggle-switch${checked ? " checked" : ""}`}><i /></span></button>;
}

function EmptyPanel({ icon, title, detail, action, href }: { icon: React.ReactNode; title: string; detail: string; action: string; href: string }) {
  return <div className="profile-empty"><span className="profile-empty-icon">{icon}</span><h3>{title}</h3><p>{detail}</p><Link href={href} className="button button-dark">{action} <ArrowUpRight size={15} /></Link></div>;
}
