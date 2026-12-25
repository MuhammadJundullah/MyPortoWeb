"use client";

import Link from "next/link";
import { signOut } from "next-auth/react";

const items = [
  ["About & profile", "/admin/about"],
  ["Projects", "/admin/projects"],
  ["Blog", "/admin/blog"],
  ["Tools & Technologies", "/admin/techstacks"],
  ["Experience", "/admin/work-experiences"],
  ["Certificates", "/admin/certificates"],
  ["Education", "/admin/educations"],
];

export default function NavMenu({ username }: { username?: string }) {
  return <nav className="w-full rounded-[1.75rem] bg-[#0F3D3E] p-5 text-white shadow-[0_16px_42px_rgba(15,61,62,0.14)] sm:p-7">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <Link href="/admin/projects" className="text-2xl font-bold tracking-tight sm:text-3xl">MyPorto Dashboard</Link>
      <div className="flex flex-wrap items-center gap-4 text-sm">
        {username && <Link href={`/${username}`} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/40 px-4 py-2 font-semibold text-white transition hover:bg-white/10 hover:text-white">Lihat portofolio</Link>}
        <button onClick={() => signOut({ callbackUrl: "/login" })} className="rounded-full bg-white px-4 py-2 font-semibold text-[#0F3D3E] transition hover:bg-[#e8edeb] cursor-pointer">Keluar</button>
      </div>
    </div>
    <div className="mt-5 flex flex-wrap gap-2">{items.map(([label, href]) => <Link key={href} href={href} className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm text-white/85 transition hover:bg-white/15 hover:text-white">{label}</Link>)}</div>
  </nav>;
}
