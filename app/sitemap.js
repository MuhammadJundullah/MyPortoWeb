import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

const siteUrl = "https://myporfolioo.vercel.app";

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
    {
      url: `${siteUrl}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    ...authors.flatMap(({ username, posts }) => {
      const blogUrl = `${siteUrl}/${encodeURIComponent(username)}/blog`;
      return [
        { url: blogUrl },
        ...posts.map(({ id, updatedAt }) => ({
          url: `${blogUrl}/${encodeURIComponent(id)}`,
          lastModified: updatedAt,
        })),
      ];
    }),
  ];
}
