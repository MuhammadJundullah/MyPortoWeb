import { notFound } from "next/navigation";
import { RenderPortfolio } from "@/lib/render-portfolio";
import { getPublicUser } from "@/lib/public-user";
import type { Metadata } from "next";

export const revalidate = 300;

export function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }: { params: Promise<{ username: string }> }): Promise<Metadata> {
  const { username } = await params;
  const user = await getPublicUser(username);
  return user ? { title: `${user.name || user.username} | Portofolio`, description: `Portofolio ${user.name || user.username}` } : { title: "Portofolio tidak ditemukan" };
}

export default async function UserPortfolio({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  if (!/^[a-z0-9_]{3,30}$/i.test(username)) notFound();
  const user = await getPublicUser(username);
  if (!user) notFound();
  return <RenderPortfolio ownerId={user.id} username={user.username} />;
}
