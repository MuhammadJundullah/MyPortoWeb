import { PortfolioLayout } from "@/app/_sections/PortfolioLayout";
import { notFound } from "next/navigation";
import Projects from "@/app/_sections/Projects";
import { getPublicProjects } from "@/lib/public-projects";
import { getPublicUser } from "@/lib/public-user";

export default async function AllProjects({ params }: { params: Promise<{ username: string }> }) {
  const { username } = await params;
  if (!/^[a-z0-9_]{3,30}$/i.test(username)) notFound();
  const user = await getPublicUser(username);
  if (!user) notFound();

  const projects = await getPublicProjects(user.id, "all");
  return (
    <PortfolioLayout>
      <main className="min-h-screen py-12">
        <Projects data={projects} username={user.username} ownerName={user.name || user.username} />
      </main>
    </PortfolioLayout>
  );
}
