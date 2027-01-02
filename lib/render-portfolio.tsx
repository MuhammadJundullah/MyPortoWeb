import { PortfolioLayout } from "@/app/_sections/PortfolioLayout";
import Hello from "@/app/_sections/Hello";
import About from "@/app/_sections/About";
import WorkExperiences from "@/app/_sections/WorkExperiences";
import Projects from "@/app/_sections/Projects";
import { getPublicProjects } from "@/lib/public-projects";
import Certificates from "@/app/_sections/Certificates";
import Education from "@/app/_sections/Education";
import TechStack from "@/app/_sections/TechStack";
import prisma from "@/lib/prisma";
import Footer from "@/app/_sections/Footer";
import { getPortfolioLastUpdated } from "@/lib/portfolio-last-updated";
import { unstable_cache } from "next/cache";

const getCachedPortfolioData = unstable_cache(
  async (ownerId: number | null) => Promise.all([
    ownerId ? prisma.users.findUnique({ where: { id: ownerId }, select: { name: true, photo: true, email: true, phone: true, instagram: true, twitter: true, linkedin: true, github: true, upwork: true } }) : Promise.resolve(null),
    ownerId === null
      ? prisma.about.findFirst({ where: { ownerId }, orderBy: { id: "asc" } })
      : prisma.about.findUnique({ where: { ownerId }, select: { id: true, about: true, role: true, what_i_do: true } }),
    prisma.experiences.findMany({ where: { ownerId }, orderBy: { id: "desc" }, select: { id: true, company_name: true, position: true, duration: true, type: true, jobdesks: { select: { description: true } } } }),
    getPublicProjects(ownerId, ownerId === null ? "all" : "featured"),
    prisma.techStack.findMany({ where: { ownerId }, select: { id: true, name: true, image: true }, orderBy: { name: "asc" } }),
    prisma.certificates.findMany({ where: { ownerId, status: "published" }, select: { id: true, name: true, desc: true, date: true, site: true, photo: true }, orderBy: { id: "desc" } }),
    prisma.educations.findMany({ select: { name: true, school: true, major: true, date: true }, where: { ownerId }, orderBy: { id: "desc" } }),
    getPortfolioLastUpdated(ownerId),
  ]),
  ["portfolio-data-v4"],
  {
    revalidate: 300,
    tags: ["about", "projects", "certificates", "techstacks", "work-experiences"],
  }
);

function toDate(value: Date | string | null): Date | null {
  if (!value) return null;

  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export async function RenderPortfolio({ ownerId, username }: { ownerId: number | null; username?: string }) {
  const [profile, about, experiences, projects, techstacks, certificates, educations, lastUpdated] =
    await getCachedPortfolioData(ownerId);

  const name = profile?.name || username || "Sayid Muhammad Jundullah";

  return <PortfolioLayout>
    <Hello username={username} data={{ role: about?.role || "", name, photo: profile?.photo || null, linkedin: profile?.linkedin, github: profile?.github, upwork: profile?.upwork }} />
    <About data={{ id: about ? String(about.id) : "", about: about?.about || "", what_i_do: about?.what_i_do || "", role: about?.role || "" }} email={profile ? (profile.email || "") : "sayidmuhammad15@gmail.com"} phone={profile ? (profile.phone || "") : "628385329175"} />
    <Education data={educations} />
    <WorkExperiences data={experiences.map((experience) => ({ experience_id: String(experience.id), company_name: experience.company_name, position: experience.position, duration: experience.duration, type: experience.type, jobdesks: experience.jobdesks }))} />
    <Projects data={projects} username={username} />
    <TechStack data={techstacks} />
    <Certificates data={certificates} />
    <div className="border-t border-[#e4e4e0] py-6"><Footer name={name} instagram={profile?.instagram || undefined} twitter={profile?.twitter || undefined} lastUpdated={toDate(lastUpdated)} /></div>
  </PortfolioLayout>;
}
