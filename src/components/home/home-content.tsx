import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronRight, Clock3, Leaf, Sparkles, Star } from "lucide-react";
import { FoodImage } from "@/components/ui/food-image";
import { RestaurantCard } from "@/components/restaurant/restaurant-card";
import { FoodItemCard } from "@/components/restaurant/food-item-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { restaurants, allMenuItems } from "@/data/restaurants";
import { pastOrders } from "@/data/orders";
import { money } from "@/lib/pricing";

const categories = [
  { name: "Biryani", note: "Slow, soulful, spectacular", image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=520&q=84", tone: "#f0dfd2" },
  { name: "Pizza", note: "A slice of the good life", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=520&q=84", tone: "#e9ded0" },
  { name: "South Indian", note: "A very good morning", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=520&q=84", tone: "#e8e5ce" },
  { name: "Burgers", note: "Big comfort, better buns", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=520&q=84", tone: "#f2dfd1" },
  { name: "Healthy", note: "Feel good about lunch", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=520&q=84", tone: "#dfe7db" },
  { name: "Desserts", note: "Save room for lovely", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=520&q=84", tone: "#f1dfe1" },
];

const trending = [allMenuItems.find((item) => item.id === "mm-chicken"), allMenuItems.find((item) => item.id === "li-truffle"), allMenuItems.find((item) => item.id === "gs-greens"), allMenuItems.find((item) => item.id === "ss-tiramisu")].filter((item): item is NonNullable<typeof item> => Boolean(item));

export function HomeContent() {
  return <main className="home-page">
    <section className="home-hero page-wrap">
      <div className="hero-copy hero-enter">
        <div className="hero-kicker"><span><Sparkles size={13} /> YOUR TABLE, ANYWHERE</span><i /></div>
        <h1>Cravings,<br /><em>meet their match.</em></h1>
        <p>Good food has a way of making a day. Find the dishes and neighbourhood kitchens you’ll think about tomorrow.</p>
        <div className="hero-actions"><Link href="/discover" className="button button-primary button-large">Find your next favourite <ArrowRight size={18} /></Link><span><span className="avatar-stack"><b>A</b><b>N</b><b>R</b></span><small>Loved by 12k+ food people</small></span></div>
      </div>
      <div className="hero-art hero-enter hero-enter-late">
        <div className="hero-photo"><FoodImage src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=1200&q=88" alt="A generous spread of Indian dishes in warm light" priority sizes="(max-width: 850px) 100vw, 52vw" /></div>
        <div className="hero-photo-shape" />
        <div className="hero-note hero-note-top"><span className="note-star"><Star fill="currentColor" size={13} /></span><span><b>4.9</b><small>local favourite</small></span></div>
        <div className="hero-note hero-note-bottom"><span className="note-spark">✳</span><span><b>Good things</b><small>are on the way</small></span><span className="note-arrow"><ArrowUpRight size={17} /></span></div>
        <div className="hero-caption">THE LONG LUNCH <span>·</span> 03:48 PM</div>
      </div>
    </section>

    <section className="category-section page-wrap"><div className="category-topline"><span>THE MOOD IS</span><span>01 — 06</span></div><div className="category-grid">{categories.map((category, index) => <Link href={`/discover?cuisine=${encodeURIComponent(category.name)}`} className="category-tile" key={category.name} style={{ "--category-tone": category.tone } as React.CSSProperties}><div className="category-image"><FoodImage src={category.image} alt="" sizes="(max-width: 620px) 42vw, 180px" /><span className="category-number">0{index + 1}</span></div><div className="category-label"><strong>{category.name}</strong><span>{category.note}</span></div></Link>)}</div></section>

    <section className="home-section page-wrap"><SectionHeading eyebrow="THE NEIGHBOURHOOD EDIT" title="Good taste lives close." detail="The places making Bandra a little more delicious." href="/discover" /><div className="restaurant-grid">{restaurants.slice(0, 3).map((restaurant, index) => <RestaurantCard key={restaurant.id} restaurant={restaurant} index={index} />)}</div></section>

    <section className="manifesto-band"><div className="manifesto-inner page-wrap"><div className="manifesto-symbol"><span>z</span><i /></div><p className="eyebrow">NOT JUST ANOTHER FOOD APP</p><h2>Good food should feel<br /><em>like a little occasion.</em></h2><p className="manifesto-copy">From the first scroll to the last bite, we make room for the places, people and small rituals that make food worth looking forward to.</p><Link href="/discover" className="manifesto-link">Meet your neighbourhood <ArrowUpRight size={17} /></Link></div><div className="manifesto-stamp">MADE FOR<br />THE MOMENT<br /><span>✳</span></div></section>

    <section className="home-section trending-section page-wrap"><SectionHeading eyebrow="THE GROUP CHAT'S PICK" title="Currently on everyone’s mind." detail="A few things worth leaving the usual for." href="/discover?sort=popular" /><div className="trending-grid">{trending.map((item) => <FoodItemCard key={item.id} item={item} restaurant={item.restaurant} />)}</div></section>

    <section className="feature-promo page-wrap"><div className="feature-promo-copy"><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>The best plans<br />are <em>made at the table.</em></h2><p>From Friday-night feasts to “just because” tiramisu, find a reason to make it a moment.</p><Link href="/discover" className="button button-dark">Explore the good stuff <ArrowRight size={17} /></Link></div><div className="feature-promo-photo"><FoodImage src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=86" alt="A close-up of food cooking over an open flame" sizes="(max-width: 700px) 100vw, 45vw" /><span className="photo-caption">SOMETHING GOOD IS COOKING</span></div><div className="feature-sticker"><Leaf size={18} /><span>Picked<br />with love</span></div></section>

    <section className="home-section page-wrap best-rated-section"><SectionHeading eyebrow="THE ONES WE LOVE" title="A little more lovely." detail="Rated by people who know good food." href="/discover?sort=rating" /><div className="restaurant-list-featured">{restaurants.slice(3, 6).map((restaurant, index) => <RestaurantCard key={restaurant.id} restaurant={restaurant} compact index={index} />)}</div></section>

    <section className="recent-section page-wrap"><div className="recent-card"><div className="recent-card-top"><div><span className="eyebrow">PICK UP WHERE YOU LEFT OFF</span><h2>Round two?</h2><p>Your recent good decisions, right here.</p></div><div className="recent-icon"><Clock3 size={20} /></div></div>{pastOrders.slice(0, 1).map((order) => <div className="recent-order" key={order.id}><div className="recent-order-mark">{order.restaurantName.slice(0, 1)}</div><div><strong>{order.restaurantName}</strong><small>Last ordered · {new Date(order.placedAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" })}</small></div><span>{money(order.amount)}</span><Link href={`/restaurants/${restaurants.find((restaurant) => restaurant.name === order.restaurantName)?.slug ?? "filter-coffee-house"}`} aria-label="Order again"><ChevronRight size={18} /></Link></div>)}</div><div className="offer-card"><div className="offer-copy"><span className="eyebrow">A FIRST DATE, ON US</span><h2>Good things<br />start with <em>hello.</em></h2><p>Take ₹150 off your first order over ₹699.</p><Link href="/discover" className="text-link">See what’s cooking <ArrowUpRight size={16} /></Link></div><div className="offer-disc"><span>₹</span><strong>150</strong><small>OFF</small><i>FIRST150</i></div><div className="offer-smallprint">A little welcome from us</div></div></section>

    <section className="bottom-cta page-wrap"><span className="eyebrow">YOUR NEXT GREAT MEAL IS OUT THERE</span><h2>Let’s find <em>the one.</em></h2><Link href="/discover" className="button button-primary button-large">Discover restaurants <ArrowRight size={18} /></Link></section>
  </main>;
}
