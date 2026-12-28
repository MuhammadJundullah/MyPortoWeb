import SectionHeading from "./SectionHeading";
import Image from "next/image";
import type { EducationsType } from "@/lib/type";

interface EducationsProps {
  data: EducationsType[];
}

export default function Educations({ data }: EducationsProps) {
  return (
    <section id="Educations">
      <SectionHeading number="02" title="Education" />
      {!data.length && <p className="text-[#626262]">No education history to display yet.</p>}
      <ol>
        {data.map((education, index) => (
          <li key={`${education.school}-${index}`} className="relative flex items-start gap-4 pb-10 pl-6 last:pb-0 sm:gap-7 sm:pl-12">
            {index < data.length - 1 && <span aria-hidden className="absolute left-1 top-3 h-full w-px bg-[#d2d9d5]" />}
            <span aria-hidden className="absolute left-0 top-3 size-[9px] rounded-full bg-[#174c43]" />
            {education.name && <Image src={education.name} alt="" width={96} height={96} className="size-12 shrink-0 object-contain mix-blend-multiply sm:size-16" />}
            <div className="flex flex-1 flex-col gap-2 md:flex-row md:justify-between md:gap-6">
              <div>
                <h3 className="text-xl font-medium tracking-tight sm:text-2xl">{education.school}</h3>
                <p className="mt-1 text-[#626262]">{education.major}</p>
              </div>
              <p className="font-mono text-xs leading-7 text-[#174c43] sm:text-sm">{education.date}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
