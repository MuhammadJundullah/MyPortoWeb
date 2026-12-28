
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { FaArrowUpRightFromSquare } from "react-icons/fa6";
type ProjectsType = { id: string; judul: string; tech: string | null; photo: string | null };
import CustomAnimatedContent from "@/app/_components/AnimatedContent/CustomAnimateContent";

interface Props {
  data: ProjectsType[];
  username?: string;
  ownerName?: string;
}

export default function Projects({ data: projects, username, ownerName }: Props) {
  const featured = username && !ownerName;

  return (
    <section id="projects">
      <div className={`mx-5 flex max-w-6xl flex-col text-[#1f2a2a] sm:mx-auto ${ownerName ? "py-8 sm:py-12" : ""}`}>
        {ownerName ? (
          <Link href={`/${username}#projects`} className="mb-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#0F3D3E] hover:underline">
            <ArrowLeft size={16} /> {ownerName} · Portfolio
          </Link>
        ) : (
          <div className="mb-6 flex items-center gap-4"><span className="rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Pilihan</span><span className="h-px flex-1 bg-[#dfe5e2]" /></div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-4">
          {featured ? (
            <>
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">Featured Projects</h2>
              <Link href={`/${username}/projects`} className="group inline-flex items-center gap-3 rounded-full bg-[#0F3D3E] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#185556]">
                Other Projects <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </>
          ) : <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">All Projects</h1>}
        </div>

        <div className={`mt-8 p-5 sm:mt-10 sm:p-8 ${ownerName ? "mb-8 sm:mb-10 rounded-[2rem] bg-white shadow-[0_18px_55px_rgba(27,46,43,0.06)]" : "portfolio-surface"}`}>
          {projects.length === 0 ? (
            <p className="py-10 text-center text-base text-gray-500 dark:text-gray-300">
              {featured ? "Belum ada proyek pilihan." : "Belum ada proyek yang diterbitkan."}
            </p>
          ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, i) => {
              const technologies = (project.tech || "").split(",").filter(Boolean);
              const animationDelay = i * 0.01;
              const finalDirection = "vertical";
              const finalDistance = 80;
              return (
                <div key={project.id}>
                  <Link
                    href={`/project/${project.id}${username ? `?username=${encodeURIComponent(username)}` : ""}`}
                    className="group block">
                    <div className="transition-all duration-300">
                      <CustomAnimatedContent
                        distance={finalDistance}
                        direction={finalDirection}
                        initialOpacity={0}
                        animateOpacity
                        threshold={0.1}
                        delay={animationDelay}>
                        {/* Modern Card Container */}
                        <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[1.5rem] border border-[#edf0ee] bg-white transition-shadow duration-300 group-hover:shadow-lg">
                          {/* Image Section */}
                          <div className="relative h-48 overflow-hidden">
                            {typeof project.photo === "string" && project.photo ? (
                              <Image
                                src={project.photo}
                                alt={project.judul}
                                height={200}
                                width={320}
                                sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 350px"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center bg-[#e8edeb] text-sm font-medium text-[#697674]">
                                Belum ada foto proyek
                              </div>
                            )}

                          </div>

                          {/* Content Section */}
                            <div className="p-5">
                            <h3 className="mb-3 line-clamp-2 text-xl font-bold text-[#1f2a2a]">
                              {project.judul}
                            </h3>

                            {/* Tech Stack */}
                            <div className="flex flex-wrap gap-1 mb-4">
                              {technologies
                                .slice(0, 3)
                                .map((tech, index) => (
                                  <span
                                    key={index}
                                    className="rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-medium text-[#52615e]">
                                    {tech.trim()}
                                  </span>
                                ))}
                              {technologies.length > 3 && (
                                <span className="rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-medium text-[#697674]">
                                  +{technologies.length - 3}
                                </span>
                              )}
                            </div>

                            {/* Action Button */}
                            <div className="flex justify-between items-center">
                              <div className="flex items-center text-[#0F3D3E] text-sm font-semibold">
                                View Details
                                <FaArrowUpRightFromSquare className="ml-1 transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                              </div>
                            </div>
                          </div>

                          {/* Hover Effect Border */}
                        </div>
                      </CustomAnimatedContent>
                    </div>
                  </Link>
                </div>
              );
            })}
          </div>
          )}
        </div>
      </div>
    </section>
  );
}
