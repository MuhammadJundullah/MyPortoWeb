"use client";

import Image from "next/image";
type TechStackType = { id: number; name: string; image: string };

interface TechStackProps {
  data: TechStackType[];
}

export default function TechStack({ data }: TechStackProps) {
  return (
    <section id="techstack-accordion" className="py-8 sm:py-12">
      <div className="mx-5 flex max-w-6xl flex-col sm:mx-auto">
        <div className="mb-10">
          <div className="mb-6 flex items-center gap-4"><span className="rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Toolkit</span><span className="h-px flex-1 bg-[#dfe5e2]" /></div>
          <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#1f2a2a] sm:text-4xl">Tools &amp; Technologies</h2>

          <div className="rounded-[2rem] bg-white p-5 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-8">
            {data.length ? (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {data.map((tool) => (
                  <div
                    key={tool.id}
                    className="flex min-h-20 items-center gap-3 rounded-2xl border border-[#edf0ee] bg-[#f8f9f8] p-4 text-left"
                  >
                    {typeof tool.image === "string" && tool.image ? (
                      <Image
                        src={tool.image}
                        alt=""
                        width={40}
                        height={40}
                        className="size-10 shrink-0 object-contain"
                      />
                    ) : null}
                    <span className="font-semibold text-[#344240]">
                      {tool.name}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-gray-500 dark:text-gray-300">
                Belum ada tools dan teknologi.
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
