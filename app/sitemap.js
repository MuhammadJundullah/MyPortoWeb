import { blogDirectory, blogPath, siteUrl } from "@/lib/site-url";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function sitemap() {
  const published = { publishedAt: { not: null } };
  const authors = await prisma.users.findMany({
    where: { posts: { some: published } },
    orderBy: { username: "asc" },
    select: {
      username: true,
      posts: {
        where: published,
        select: { id: true, updatedAt: true },
        orderBy: { publishedAt: "desc" },
      },
    },
  });

  return [
    { url: `${siteUrl}/` },
    { url: siteUrl + blogDirectory },
    ...authors.flatMap(({ username, posts }) => {
      if (!posts.length) return [];
      const lastModified = posts.reduce(
        (latest, post) => post.updatedAt > latest ? post.updatedAt : latest,
        posts[0].updatedAt,
      );
      return [
        { url: siteUrl + blogPath(username), lastModified },
        ...posts.map(({ id, updatedAt }) => ({
          url: siteUrl + blogPath(username, id),
          lastModified: updatedAt,
        })),
      ];
    }),
  ];
}
