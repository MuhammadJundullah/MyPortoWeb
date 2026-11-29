"use client";

import { useState } from "react";
import type { WorkExperienceType } from "@/lib/type";

interface WorkExperiencesProps {
  data: WorkExperienceType[];
}

export default function WorkExperiences({ data }: WorkExperiencesProps) {
  // Initialize state with the received data
  const [experiences] = useState<WorkExperienceType[]>(data);

  return (
    <section id="work-experiences">
      <div className="mx-5 mb-10 flex max-w-6xl flex-col sm:mx-auto sm:mb-16">
        <div className="mb-6 flex items-center gap-4"><span className="rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Karier</span><span className="h-px flex-1 bg-[#dfe5e2]" /></div>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#1f2a2a] sm:text-4xl">My Work Experiences</h2>

        <div className="rounded-[2rem] bg-white p-6 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-10">
          {experiences.length === 0 ? (
            <p className="py-10 text-center text-base text-gray-500 dark:text-gray-300">
              No work experiences to display yet.
            </p>
          ) : (
          <ol className="relative space-y-8 before:absolute before:-ml-px before:h-full before:w-0.5 before:rounded-full before:bg-[#dfe5e2]">
            {experiences.map((exp) => (
              <li
                key={exp.experience_id}
                className="relative -ms-1.5 flex items-start gap-4">
                <span className="size-3 shrink-0 rounded-full bg-[#0F3D3E]"></span>

                <div className="-mt-2">
                  <h3 className="mb-3 text-lg font-bold text-[#1f2a2a] sm:text-2xl">
                    {exp.position} at {exp.company_name}
                  </h3>

                  <time className="flex flex-wrap items-center gap-3 text-sm font-medium text-[#697674] sm:mt-3 sm:text-base">
                    <p className="w-fit rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold text-[#0F3D3E]">
                      {exp.type}
                    </p>
                    {exp.duration}
                  </time>

                  <ul className="mt-5 mb-8 list-inside list-disc space-y-2 text-start text-base leading-7 text-[#52615e]">
                    {exp.jobdesks.map((job, idx) => (
                      <li key={`${exp.experience_id}-job-${idx}`}>
                        {job.description}
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
          )}
        </div>
      </div>
    </section>
  );
}
