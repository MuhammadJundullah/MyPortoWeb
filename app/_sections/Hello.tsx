import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import HeaderScroll from "@/app/_components/HeaderScrool/HeaderScrool";

interface HeroProps {
  username?: string;
  data: { role: string; name: string; photo?: string | null; linkedin?: string | null; github?: string | null; upwork?: string | null };
}

export default function Hello({ data, username }: HeroProps) {
  const initials = data.name.trim().split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  const links = [
    { title: "LinkedIn", href: data.linkedin },
    { title: "GitHub", href: data.github },
    { title: "Upwork", href: data.upwork && /^https?:\/\//i.test(data.upwork) ? data.upwork : null },
    { title: "Blog", href: username ? `/${username}/blog` : null },
  ];

  return (
    <section id="hello" className="grid items-center gap-10 pt-28 sm:pt-36 md:grid-cols-[minmax(0,1fr)_31%] md:gap-14 lg:pt-44">
      <HeaderScroll username={username} initials={initials} />
      <div>
        {data.role && <p className="mb-5 font-mono text-sm tracking-tight text-[#174c43] sm:text-base">{data.role}</p>}
        <h1 className="text-balance text-[clamp(2.75rem,8vw,6.25rem)] font-medium leading-[1.02] tracking-[-0.065em]">
          {data.name}<span className="text-[#174c43]">.</span>
        </h1>
        <div className="mt-8 flex flex-wrap gap-x-7 gap-y-3 sm:mt-12">
          {links.map(({ title, href }) => href && (
            <Link key={title} href={href} target={href.startsWith("/") ? undefined : "_blank"} rel="noopener noreferrer"
              className="group inline-flex items-center gap-1 border-b border-[#174c43]/40 pb-1 text-sm font-medium text-[#174c43]">
              {title} <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
            </Link>
          ))}
        </div>
      </div>
      {data.photo ? (
        <Image src={data.photo} alt={data.name} width={600} height={750} priority
          sizes="(max-width: 767px) 90vw, (max-width: 1280px) 30vw, 360px"
          className="aspect-[5/4] w-full rounded-[6px] object-cover object-[50%_15%] md:object-center md:aspect-[4/5]" />
      ) : (
        <div aria-hidden="true" className="hidden aspect-[4/5] place-items-center bg-[#174c43] text-7xl tracking-tighter text-[#fafaf8] md:grid">{initials}</div>
      )}
    </section>
  );
}
