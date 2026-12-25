import { headers } from "next/headers";
import { NextRequest } from "next/server";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { getOwnerId } from "@/lib/portfolio-owner";
import prisma from "@/lib/prisma";
import Editor from "./Editor";

export default async function ManageBlog({ searchParams }: { searchParams: Promise<{ edit?: string }> }) {
  const ownerId = await getOwnerId(new NextRequest("http://localhost/admin/blog", { headers: await headers() }));
  if (!ownerId) redirect("/login");
  const { edit } = await searchParams;
  if (edit === "new") return <Editor key="new" />;
  if (edit) {
    if (typeof edit !== "string") notFound();
    const post = await prisma.blogPost.findUnique({ where: { id: edit, ownerId } });
    if (!post) notFound();
    return <Editor key={post.id} post={post} />;
  }
  const user = await prisma.users.findUnique({
    where: { id: ownerId },
    select: { username: true, posts: {
      orderBy: { updatedAt: "desc" },
      select: { id: true, title: true, publishedAt: true, updatedAt: true },
    } },
  });
  if (!user) redirect("/login");
  return (
    <section className="mx-auto max-w-6xl py-10 sm:px-4">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-bold">Blog</h1>
        <div className="flex items-center gap-5 text-sm font-semibold">
          <Link href={`/${user.username}/blog`}>Lihat blog ↗</Link>
          <Link href="/admin/blog?edit=new" className="rounded-full bg-[#0F3D3E] px-5 py-3 text-white">+ Tulis artikel</Link>
        </div>
      </div>
      <div className="divide-y divide-slate-100 rounded-3xl bg-white px-6 shadow-sm">
        {!user.posts.length && <p className="py-14 text-center text-slate-500">Belum ada artikel. Pilih Tulis artikel untuk memulai.</p>}
        {user.posts.map(post => (
          <div key={post.id} className="flex items-center justify-between gap-4 py-5">
            <div className="min-w-0">
              <p className="text-sm text-slate-500">{post.publishedAt ? "Terbit" : "Draf"} · Diedit {post.updatedAt.toLocaleDateString("id-ID")}</p>
              <h2 className="mt-1 break-words text-lg font-semibold">{post.title}</h2>
            </div>
            <Link className="rounded-full border px-4 py-2 text-sm font-semibold" href={`/admin/blog?edit=${post.id}`}>Edit</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
