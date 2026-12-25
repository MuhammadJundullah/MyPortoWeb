import prisma from "@/lib/prisma";

export function getPublicProjects(ownerId: number | null, scope: "featured" | "all") {
  return prisma.projects.findMany({
    where: { ownerId, status: "published", featured: scope === "featured" ? true : undefined },
    select: { id: true, judul: true, tech: true, photo: true },
    orderBy: [{ judul: "asc" }, { id: "asc" }],
  });
}
