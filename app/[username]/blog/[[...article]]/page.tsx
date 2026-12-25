import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import styles from "./article.module.css";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import prisma from "@/lib/prisma";
import { getPublicUser } from "@/lib/public-user";

type Props = { params: Promise<{ username: string; article?: string[] }> };

const getBlog = cache(async (username: string, id?: string) => {
  if (!/^[a-z0-9_]{3,30}$/i.test(username)) notFound();
  const user = await getPublicUser(username);
  if (!user) notFound();
  const post = id ? await prisma.blogPost.findUnique({
    where: { id, ownerId: user.id, publishedAt: { not: null } },
  }) : null;
  if (id && !post) notFound();
  const html = post && /<[a-z][^>]*>/i.test(post.content)
    ? sanitizeHtml(post.content, {
        allowedAttributes: { a: ["href", "title"] },
        allowedSchemes: ["http", "https", "mailto", "tel"],
        allowProtocolRelative: false,
      })
    : null;
  return { user, post, html, author: user.name || user.username, base: `/${user.username}/blog` };
});

async function resolveBlog(params: Props["params"]) {
  const { username, article } = await params;
  if (article && article.length > 1) notFound();
  return getBlog(username, article?.[0]);
}

export async function generateMetadata({ params }: Props) {
  const { author, post, html } = await resolveBlog(params);
  const excerpt = html === null ? post?.content : sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  }).replace(/\s+/g, " ").trim();
  return {
    title: `${post?.title || "Blog"} | ${author}`,
    description: post?.summary || excerpt?.slice(0, 160) || `Artikel terbaru dari ${author}.`,
  };
}

function Byline({ category, publishedAt }: { category: string | null; publishedAt: Date | null }) {
  return <div className="flex flex-wrap items-center gap-3 text-sm text-[#52615e]">
    {category && <span className="rounded-full bg-[#e1eae7] px-3 py-1 font-semibold text-[#0F3D3E]">{category}</span>}
    <time dateTime={publishedAt?.toISOString()}>{publishedAt?.toLocaleDateString("id-ID", { dateStyle: "long" })}</time>
  </div>;
}

export default async function Blog({ params }: Props) {
  const { user, author, post, html, base } = await resolveBlog(params);
  const posts = post ? [] : await prisma.blogPost.findMany({
    where: { ownerId: user.id, publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
    select: { id: true, title: true, photo: true, summary: true, category: true, publishedAt: true },
  });
  return (
    <main className="min-h-screen bg-[#f1f4f3] px-5 py-8 text-[#1f2a2a] sm:py-14 [overflow-wrap:anywhere]">
      <div className="mx-auto max-w-6xl">
        <Link href={post ? base : `/${user.username}`} className="inline-flex items-center gap-2 rounded-full bg-[#0F3D3E] px-5 py-3 text-sm font-semibold text-white">
          <ArrowLeft size={16} /> {post ? "Semua artikel" : "Portofolio"} · {author}
        </Link>
        {post ? (
          <article className="mt-10 rounded-[2rem] bg-white p-6 shadow-sm sm:p-12">
            <Byline {...post} />
            <h1 className="my-5 text-3xl font-bold tracking-tight sm:text-5xl">{post.title}</h1>
            {post.summary && <p className="mb-6 text-xl text-[#52615e]">{post.summary}</p>}
            {post.photo && <Image src={post.photo} alt="" width={1024} height={576} className="my-8 h-auto w-full rounded-2xl" />}
            {html === null ? (
              <div className="mt-8 whitespace-pre-wrap text-lg leading-8">{post.content}</div>
            ) : (
              <div className={`mt-8 text-lg leading-8 ${styles.content}`} dangerouslySetInnerHTML={{ __html: html }} />
            )}
          </article>
        ) : (
          <>
            <h1 className="my-10 text-4xl font-bold tracking-tight sm:text-6xl">Blog {author}</h1>
            {!posts.length && <p className="rounded-3xl bg-white p-10 text-center">Belum ada artikel yang diterbitkan.</p>}
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {posts.map(item => (
                <Link key={item.id} href={`${base}/${item.id}`} className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm transition hover:shadow-lg">
                  {item.photo && <Image src={item.photo} alt="" width={720} height={405} className="aspect-video w-full object-cover" />}
                  <div className="flex flex-1 flex-col p-6">
                    <Byline {...item} />
                    <h2 className="my-4 text-2xl font-bold">{item.title}</h2>
                    <p className="line-clamp-3 text-[#52615e]">{item.summary}</p>
                    <span className="mt-auto flex items-center gap-2 pt-6 font-semibold text-[#0F3D3E]">Baca artikel <ArrowUpRight size={17} /></span>
                  </div>
                </Link>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}
