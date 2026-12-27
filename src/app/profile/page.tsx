import { ProfileContent } from "@/components/profile/profile-content";

export default async function ProfilePage({ searchParams }: { searchParams: Promise<{ tab?: string }> }) {
  const params = await searchParams;
  return <ProfileContent initialTab={params.tab} />;
}
