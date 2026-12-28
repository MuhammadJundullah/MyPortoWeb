"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, LogOut } from "lucide-react";

const items = [
  ["Profil", "/admin/about"],
  ["Pendidikan", "/admin/educations"],
  ["Pengalaman", "/admin/work-experiences"],
  ["Proyek", "/admin/projects"],
  ["Teknologi", "/admin/techstacks"],
  ["Sertifikat", "/admin/certificates"],
  ["Blog", "/admin/blog"],
];

export default function NavMenu({ username }: { username?: string }) {
  const pathname = usePathname();

  return (
    <header>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e0] py-5 sm:py-7">
        <Link href="/admin/projects" className="text-xl font-semibold tracking-[-0.055em] text-[#174c43] sm:text-2xl">
          MyPorto<span className="ml-4 hidden font-mono text-xs font-normal tracking-normal text-[#626262] sm:inline">/ Dashboard</span>
        </Link>
        <div className="flex items-center gap-4 text-sm font-medium sm:gap-8">
          {username && <Link href={`/${username}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#174c43] hover:underline">
            <span className="hidden sm:inline">Lihat</span> Portofolio <ArrowUpRight size={16} />
          </Link>}
          <button type="button" onClick={() => signOut({ callbackUrl: "/login" })} className="flex items-center gap-2 py-2 text-[#626262] hover:text-black">
            <LogOut size={15} /> Keluar
          </button>
        </div>
      </div>
      <nav aria-label="Menu dashboard" className="flex flex-wrap gap-x-5 border-b border-[#e4e4e0] sm:gap-x-7">
        {items.map(([label, href], index) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} aria-current={active ? "page" : undefined}
              className={`flex items-baseline gap-2 border-b-2 py-3 text-sm sm:py-5 ${active ? "border-[#174c43] font-medium text-[#174c43]" : "border-transparent text-[#626262]"}`}>
              <span aria-hidden className="hidden font-mono text-[11px] lg:inline">0{index + 1}</span>
              {label}
            </Link>
          );
        })}
      </nav>
    </header>
  );
}
