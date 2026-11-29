"use client";
import { useState } from "react";
import Image from "next/image";
import type { EducationsType } from "@/lib/type";

interface EducationsProps {
  data: EducationsType[];
}

export default function Educations({ data }: EducationsProps) {
  const [educations] = useState<EducationsType[]>(data);

  return (
    <section id="Educations">
      <div className="mx-5 flex max-w-6xl flex-col sm:mx-auto sm:py-12">
        <div className="mb-6 flex items-center gap-4"><span className="rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Pendidikan</span><span className="h-px flex-1 bg-[#dfe5e2]" /></div>
        <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#1f2a2a] sm:text-4xl">Education</h2>
        <div className="mx-auto my-4 w-full max-w-4xl rounded-[2rem] bg-white p-6 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-10">
          {educations.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-300 text-center">No education history to display yet.</p>
          ) : (
            <ol className="space-y-12">
              {educations.map((education, index) => (
                <li key={`${education.school}-${index}`} className="relative flex gap-5 pl-8">
                  {index < educations.length - 1 && (
                    <span aria-hidden="true" className="absolute left-[5px] top-2 h-[calc(100%+3.25rem)] w-0.5 bg-gray-200 dark:bg-gray-700" />
                  )}
                  <span aria-hidden="true" className="absolute left-0 top-2 size-3 rounded-full bg-[#0F3D3E]" />
                  <Image
                    src={education.name}
                    alt={`${education.school} logo`}
                    width={128}
                    height={128}
                    unoptimized
                    className="size-20 shrink-0 rounded-full border border-gray-200 bg-white object-contain p-1 sm:size-32"
                  />
                  <div className="min-w-0 pb-1">
                    <h3 className="text-xl font-bold text-[#1f2a2a] sm:text-2xl">
                      {education.school}
                    </h3>
                    <p className="mt-1 text-base text-[#52615e] sm:text-lg">
                      {education.major}
                    </p>
                    <time className="mt-2 inline-flex rounded-full bg-[#e8edeb] px-3 py-1 text-sm font-medium text-[#697674]">
                      {education.date}
                    </time>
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
