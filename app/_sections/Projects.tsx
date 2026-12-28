import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import SectionHeading from "./SectionHeading";
import CustomAnimatedContent from "@/app/_components/AnimatedContent/CustomAnimateContent";

type ProjectsType = { id: string; judul: string; tech: string | null; photo: string | null };

interface Props {
  data: ProjectsType[];
  username?: string;
  ownerName?: string;
}

export default function Projects({ data: projects, username, ownerName }: Props) {
  return (
    <section id="projects">
      {ownerName ? (
        <>
          <Link href={`/${username}#projects`} className="inline-flex items-center gap-2 text-sm text-[#174c43]">
            <ArrowLeft size={16} /> {ownerName} · Portfolio
          </Link>
          <h1 className="my-12 border-b border-[#e4e4e0] pb-6 text-5xl font-medium tracking-tighter">All Projects</h1>
        </>
      ) : (
        <SectionHeading number="04" title="Selected Projects">
          {username && <Link href={`/${username}/projects`} className="group inline-flex items-center gap-2 text-sm font-medium text-[#174c43]">
            Other Projects <ArrowRight size={17} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>}
        </SectionHeading>
      )}
      {!projects.length && <p className="text-[#626262]">{ownerName ? "Belum ada proyek yang diterbitkan." : "Belum ada proyek pilihan."}</p>}
      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2">
        {projects.map(project => (
          <CustomAnimatedContent key={project.id}>
            <Link href={`/project/${project.id}${username ? `?username=${encodeURIComponent(username)}` : ""}`} className="group">
              <div className="grid aspect-[16/10] place-items-center overflow-hidden rounded-[6px] bg-[#eceeea]">
                {project.photo ? (
                  <Image src={project.photo} alt="" width={896} height={560}
                    sizes="(max-width: 639px) 90vw, (max-width: 1280px) 45vw, 560px"
                    className="h-full w-full object-cover" />
                ) : <span className="text-sm text-[#626262]">Belum ada foto proyek</span>}
              </div>
              <h3 className="mt-5 flex justify-between gap-4 text-xl font-medium tracking-tight sm:text-2xl">
                {project.judul}
                <ArrowUpRight className="shrink-0 text-[#174c43] motion-safe:transition-transform motion-safe:group-hover:-translate-y-1" />
              </h3>
              {project.tech && <p className="mt-2 font-mono text-xs leading-6 text-[#626262]">
                {project.tech.split(",").map(tech => tech.trim()).filter(Boolean).join(" / ")}
              </p>}
            </Link>
          </CustomAnimatedContent>
        ))}
      </div>
    </section>
  );
}
