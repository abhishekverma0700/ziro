import { DiscoveryContent } from "@/components/restaurant/discovery-content";

export default async function DiscoverPage({ searchParams }: { searchParams: Promise<{ q?: string; cuisine?: string; sort?: string }> }) {
  const params = await searchParams;
  return <DiscoveryContent initialQuery={params.q ?? ""} initialCuisine={params.cuisine ?? ""} initialSort={params.sort ?? "recommended"} />;
}
