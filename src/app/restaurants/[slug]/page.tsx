import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { RestaurantDetail } from "@/components/restaurant/restaurant-detail";
import { restaurants } from "@/data/restaurants";

export function generateStaticParams() {
  return restaurants.map((restaurant) => ({ slug: restaurant.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const restaurant = restaurants.find((item) => item.slug === slug);
  return { title: restaurant?.name ?? "Restaurant" };
}

export default async function RestaurantPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const restaurant = restaurants.find((item) => item.slug === slug);
  if (!restaurant) notFound();
  return <RestaurantDetail restaurant={restaurant} />;
}
