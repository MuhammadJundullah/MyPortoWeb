import { editorialPage } from "@/app/_sections/PortfolioLayout";
import Footer from "@/app/_sections/Footer";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import styles from "./article.module.css";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { blogPath, siteUrl } from "@/lib/site-url";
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
  const posts = post ? [] : await prisma.blogPost.findMany({
    where: { ownerId: user.id, publishedAt: { not: null } },
    orderBy: { publishedAt: "desc" },
    select: { id: true, title: true, photo: true, summary: true, category: true, publishedAt: true, updatedAt: true },
  });
  const excerpt = html === null ? post?.content : sanitizeHtml(html, {
    allowedTags: [],
    allowedAttributes: {},
  }).replace(/\s+/g, " ").trim();
  const author = user.name || user.username;
  const canonical = siteUrl + blogPath(user.username, post?.id);
  const description = post?.summary || excerpt?.slice(0, 160) || `Artikel terbaru dari ${author}.`;
  return { user, post, posts, html, author, base: blogPath(user.username), canonical, description };
});

async function resolveBlog(params: Props["params"]) {
  const { username, article } = await params;
  if (article && article.length > 1) notFound();
  return getBlog(username, article?.[0]);
}

export async function generateMetadata({ params }: Props) {
  const { author, post, posts, canonical, description } = await resolveBlog(params);
  return {
    title: `${post?.title || "Blog"} | ${author}`,
    description,
    alternates: { canonical },
    robots: { index: Boolean(post || posts.length), follow: true },
  };
}

function Byline({ category, publishedAt }: { category: string | null; publishedAt: Date | null }) {
  return <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-[#626262] sm:text-sm">
    {category && <span className="text-[#174c43]">{category}</span>}
    <time dateTime={publishedAt?.toISOString()}>{publishedAt?.toLocaleDateString("id-ID", { dateStyle: "long" })}</time>
  </div>;
}

export default async function Blog({ params }: Props) {
  const { user, author, post, posts, html, base, canonical, description } = await resolveBlog(params);
  const lastUpdated = post?.updatedAt ?? posts.reduce<Date | null>(
    (latest, item) => !latest || item.updatedAt > latest ? item.updatedAt : latest,
    null,
  );
  return (
    <div className={editorialPage}>
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col">
        <nav aria-label="Navigasi blog" className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-[#e4e4e0] py-5 text-sm font-medium">
          <Link href={post ? base : `/${user.username}`} className="inline-flex items-center gap-2 text-[#174c43]">
            <ArrowLeft size={17} /> {post ? "Semua artikel" : "Portofolio"}
          </Link>
          <Link href={post ? `/${user.username}` : `/${user.username}/projects`} className="inline-flex items-center gap-1">
            {post ? "Portofolio" : "Semua proyek"} <ArrowUpRight size={16} />
          </Link>
        </nav>
        <main className="flex-1 py-12 sm:py-20">
          {post ? (
            <article>
              <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@type": "BlogPosting",
                  mainEntityOfPage: canonical,
                  headline: post.title,
                  description,
                  author: { "@type": "Person", name: author, url: siteUrl + base },
                  datePublished: post.publishedAt?.toISOString(),
                  dateModified: post.updatedAt.toISOString(),
                  image: post.photo || undefined,
                  articleSection: post.category || undefined,
                }).replace(/</g, "\\u003c"),
              }} />
              <header>
                <Byline {...post} />
                <h1 className={styles.title}>{post.title}</h1>
                <p className="mt-6 text-sm text-[#626262]">
                  Oleh <Link href={`/${user.username}`} className="font-medium text-[#174c43] hover:underline">{author}</Link>
                </p>
                {post.summary && <p className="mt-8 max-w-4xl text-lg leading-relaxed tracking-tight text-[#626262] sm:text-2xl">{post.summary}</p>}
              </header>
              {post.photo && (
                <Image src={post.photo} alt="" width={1440} height={810} priority
                  sizes="(max-width: 1280px) 90vw, 1152px"
                  className="mt-10 h-auto max-h-[80vh] w-full rounded-[6px] bg-[#eeefeb] object-contain sm:mt-14" />
              )}
              {html === null ? (
                <div className={`${styles.content} whitespace-pre-wrap`}>{post.content}</div>
              ) : (
                <div className={styles.content} dangerouslySetInnerHTML={{ __html: html }} />
              )}
            </article>
          ) : (
            <>
              <header className="mb-10 sm:mb-16">
                <p className="font-mono text-sm text-[#174c43]">{author} / Blog</p>
                <h1 className={styles.title}>Semua artikel</h1>
              </header>
              {!posts.length && <p className="border-t border-[#e4e4e0] py-8 text-[#626262]">Belum ada artikel yang diterbitkan.</p>}
              {posts.map((item, index) => (
                <article key={item.id} className="border-t border-[#e4e4e0] py-8 sm:py-12">
                  <Link href={blogPath(user.username, item.id)} className="group grid items-center gap-6 md:grid-cols-[1fr_34%] md:gap-12">
                    <div className={item.photo ? "" : "md:col-span-2"}>
                      <Byline {...item} />
                      <h2 className="my-4 max-w-4xl text-balance text-2xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl">
                        {item.title}
                      </h2>
                      {item.summary && <p className="line-clamp-3 max-w-3xl leading-7 text-[#626262]">{item.summary}</p>}
                      <span className="mt-6 inline-flex items-center gap-1 border-b border-[#174c43]/40 pb-1 text-sm font-medium text-[#174c43]">
                        Baca artikel <ArrowUpRight size={16} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                      </span>
                    </div>
                    {item.photo && (
                      <div className="order-first overflow-hidden rounded-[6px] bg-[#eeefeb] md:order-last">
                        <Image src={item.photo} alt="" width={800} height={500} priority={index === 0}
                          sizes="(max-width: 767px) 90vw, (max-width: 1280px) 31vw, 392px"
                          className="aspect-[16/10] w-full object-cover motion-safe:transition-transform motion-safe:duration-500 motion-safe:group-hover:scale-[1.03]" />
                      </div>
                    )}
                  </Link>
                </article>
              ))}
            </>
          )}
        </main>
        <div className="border-t border-[#e4e4e0] py-6">
          <Footer
            name={author}
            instagram={user.instagram || undefined}
            twitter={user.twitter || undefined}
            lastUpdated={lastUpdated}
          />
        </div>
      </div>
    </div>
  );
}
