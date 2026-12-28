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
    <section>
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
        <h1>Blog</h1>
        <div className="flex items-center gap-5 text-sm font-semibold">
          <Link href={`/${user.username}/blog`}>Lihat blog ↗</Link>
          <Link href="/admin/blog?edit=new" className="admin-primary">+ Tulis artikel</Link>
        </div>
      </div>
      <div className="divide-y divide-[#e4e4e0] border-t border-[#e4e4e0]">
        {!user.posts.length && <p className="py-14 text-center text-slate-500">Belum ada artikel. Pilih Tulis artikel untuk memulai.</p>}
        {user.posts.map(post => (
          <div key={post.id} className="flex items-center justify-between gap-4 py-5">
            <div className="min-w-0">
              <p className="font-mono text-xs text-[#626262]">{post.publishedAt ? "Terbit" : "Draf"} · Diedit {post.updatedAt.toLocaleDateString("id-ID")}</p>
              <h2 className="mt-1 break-words text-lg font-semibold">{post.title}</h2>
            </div>
            <Link className="rounded-[5px] border px-4 py-2 text-sm font-medium" href={`/admin/blog?edit=${post.id}`}>Edit</Link>
          </div>
        ))}
      </div>
    </section>
  );
}
