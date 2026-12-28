import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { editorialPage } from "@/app/_sections/PortfolioLayout";
import SectionHeading from "@/app/_sections/SectionHeading";
import Footer from "@/app/_sections/Footer";
import { fetchDataFromAPI } from "@/lib/actions";
import { sanitizeEmbed } from "@/lib/embed";
import { getPortfolioLastUpdated } from "@/lib/portfolio-last-updated";
import styles from "./ProjectLayout.module.css";

export type ProjectPageProps = {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ username?: string }>;
};

type Kind = "web" | "mobile" | "analytics" | "engineering" | "ai";

function ExternalLink({ href, label }: { href: string; label: string }) {
  if (!/^https?:\/\//i.test(href)) return null;
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 border-b border-[#174c43]/40 pb-1 text-sm font-medium text-[#174c43]">
      {label} <ArrowUpRight size={16} />
    </a>
  );
}

function siteLabel(site: string) {
  if (site.includes("play.google.com")) return "Google Play";
  if (site.includes("apps.apple.com")) return "App Store";
  return "Live Demo";
}

export default async function ProjectLayout({ params, searchParams, kind }: ProjectPageProps & { kind: Kind }) {
  const { id } = await params;
  const { username } = await searchParams;
  const { owner, data } = await fetchDataFromAPI(id, username);
  const project = data[0];
  if (!project) notFound();

  const tools = project.tech.split(",").map(tool => tool.trim()).filter(Boolean);
  const portfolio = username ? `/${encodeURIComponent(username)}` : "";
  const dashboard = kind === "analytics" && /<iframe\b/i.test(project.site) ? sanitizeEmbed(project.site) : "";
  const lastUpdated = kind === "web" ? await getPortfolioLastUpdated(owner?.id ?? null) : null;

  return (
    <div className={editorialPage}>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col">
        <nav aria-label="Project navigation" className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-[#e4e4e0] py-5 text-sm font-medium">
          <Link href={`${portfolio}#projects`} className="inline-flex items-center gap-2 text-[#174c43]">
            <ArrowLeft size={17} /> Back to Projects
          </Link>
          {username && <Link href={`${portfolio}/projects`} className="inline-flex items-center gap-1">
            All Projects <ArrowUpRight size={16} />
          </Link>}
        </nav>

        <main className="flex-1 py-12 sm:py-20">
          <header className="mb-10 sm:mb-14">
            <p className="mb-5 font-mono text-sm text-[#174c43]">
              {owner?.name || username || "Portfolio"} / {project.category && project.category !== "General" ? project.category : "Project"}
            </p>
            <h1 className="max-w-5xl text-balance text-[clamp(2.4rem,6vw,5.25rem)] font-medium leading-[1.06] tracking-[-0.055em]">
              {project.judul}
            </h1>
          </header>

          {project.photo && kind !== "analytics" && (
            <figure className="mb-14 overflow-hidden rounded-[6px] bg-[#eeefeb] sm:mb-20">
              <Image src={project.photo} alt={project.judul} width={1440} height={900} priority
                sizes="(max-width: 1280px) 90vw, 1152px"
                className="h-auto max-h-[80vh] w-full object-contain" />
            </figure>
          )}

          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_30%] lg:gap-20">
            <section>
              <SectionHeading number="01" title={kind === "mobile" ? "About This App" : "About This Project"} />
              {project.desc ? (
                <div className={styles.description} dangerouslySetInnerHTML={{ __html: project.desc }} />
              ) : <p className="text-[#626262]">Belum ada deskripsi proyek.</p>}
            </section>
            <aside className="min-w-0 lg:sticky lg:top-10">
              <SectionHeading number="02" title="Tools" />
              <ul className="divide-y divide-[#e4e4e0] font-mono text-sm text-[#174c43]">
                {tools.map((tool, index) => <li key={index} className="py-3 first:pt-0">{tool}</li>)}
              </ul>
              {!tools.length && <p className="text-[#626262]">—</p>}
              <div className="mt-6 flex flex-wrap gap-5 empty:hidden">
                {kind !== "web" && <ExternalLink href={project.url} label={kind === "analytics" ? "Open Jupyter Notebook" : "Repository"} />}
                {(kind === "mobile" || kind === "ai") && <ExternalLink href={project.site} label={siteLabel(project.site)} />}
              </div>
            </aside>
          </div>
          {dashboard && (
            <section className="mt-16">
              <SectionHeading number="03" title="Dashboard Visualizations" />
              <div className={styles.dashboard} dangerouslySetInnerHTML={{ __html: dashboard }} />
            </section>
          )}
        </main>

        {kind === "web" && (
          <div className="border-t border-[#e4e4e0] py-6">
            <Footer name={owner?.name || username || "Sayid"} instagram={owner?.instagram || undefined}
              twitter={owner?.twitter || undefined} lastUpdated={lastUpdated} />
          </div>
        )}
      </div>
    </div>
  );
}
