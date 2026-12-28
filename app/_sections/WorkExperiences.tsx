import SectionHeading from "./SectionHeading";
import type { WorkExperienceType } from "@/lib/type";

interface WorkExperiencesProps {
  data: WorkExperienceType[];
}

export default function WorkExperiences({ data }: WorkExperiencesProps) {
  return (
    <section id="work-experiences">
      <SectionHeading number="03" title="Work Experience" />
      {!data.length && <p className="text-[#626262]">No work experiences to display yet.</p>}
      <ol className="divide-y divide-[#e4e4e0]">
        {data.map(exp => (
          <li key={exp.experience_id} className="grid gap-4 py-9 first:pt-0 last:pb-0 md:grid-cols-[30%_1fr] md:gap-10">
            <div className="font-mono text-xs leading-6 text-[#626262] sm:text-sm">
              <p>{exp.duration}</p>
              <p className="text-[#174c43]">{exp.type}</p>
            </div>
            <div>
              <h3 className="text-2xl font-medium tracking-tight">{exp.position}</h3>
              <p className="mt-1 text-[#174c43]">{exp.company_name}</p>
              {exp.jobdesks.length > 0 && (
                <ul className="mt-5 list-disc space-y-2 pl-5 leading-7 text-[#626262] marker:text-[#174c43]">
                  {exp.jobdesks.map((job, index) => <li key={index}>{job.description}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
