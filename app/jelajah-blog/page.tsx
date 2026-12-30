import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { editorialPage } from "@/app/_sections/PortfolioLayout";
import prisma from "@/lib/prisma";
import { blogDirectory, blogPath, siteUrl } from "@/lib/site-url";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Jelajah blog | MyPorto",
  description: "Temukan blog para penulis MyPorto dan baca artikel terbaru mereka.",
  alternates: { canonical: siteUrl + blogDirectory },
};

export default async function BlogDirectory() {
  const published = { publishedAt: { not: null } };
  const authors = await prisma.users.findMany({
    where: { posts: { some: published } },
    orderBy: { username: "asc" },
    select: {
      name: true,
      username: true,
      posts: {
        where: published,
        orderBy: [{ publishedAt: "desc" }, { id: "asc" }],
        take: 1,
        select: { id: true, title: true },
      },
    },
  });

  return (
    <div className={editorialPage}>
      <main className="mx-auto min-h-screen max-w-6xl pb-16">
        <nav className="flex min-h-20 items-center border-b border-[#e4e4e0]">
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#174c43]">
            <ArrowLeft size={16} /> MyPorto
          </Link>
        </nav>
        <header className="py-12 sm:py-20">
          <h1 className="text-4xl font-medium tracking-[-0.05em] sm:text-6xl">Jelajah blog</h1>
          <p className="mt-4 text-[#626262]">Pilih penulis atau baca artikel terbarunya.</p>
        </header>
        {!authors.length && <p>Belum ada artikel yang diterbitkan.</p>}
        <ul>
          {authors.map(({ username, name, posts: [latest] }) => latest && (
            <li key={username} className="grid gap-3 border-t border-[#e4e4e0] py-6 sm:grid-cols-[1fr_2fr] sm:gap-8">
              <Link prefetch={false} href={blogPath(username)} className="inline-flex items-center gap-2 font-mono text-sm text-[#174c43]">
                {name || username} <ArrowUpRight size={16} className="shrink-0" />
              </Link>
              <Link prefetch={false} href={blogPath(username, latest.id)} className="text-xl font-medium tracking-tight">
                {latest.title}
              </Link>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}
