import prisma from "@/lib/prisma";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";

export const fetchDataFromAPI = cache(async (id: string, username?: string) => {
  const owner = username
    ? await prisma.users.findUnique({ where: { username: username.toLowerCase() }, select: { id: true, upwork: true, name: true, instagram: true, twitter: true } })
    : null;
  if (username && !owner) return { owner: null, data: [], upworkUrl: null };
  const project = await prisma.projects.findFirst({
    where: { id, ownerId: owner?.id ?? null, status: "published" },
  });
  return {
    owner,
    data: project ? [{
      id: project.id,
      judul: project.judul,
      slug: "",
      category: project.category,
      categoryslug: "",
      url: project.url || "",
      photo: project.photo,
      tech: project.tech || "",
      site: project.site || "",
      desc: sanitizeHtml(project.desc || ""),
      createdAt: project.createdAt?.toISOString() || "",
      updatedAt: project.updatedAt?.toISOString() || "",
      status: "published" as const,
    }] : [],
    upworkUrl: owner?.upwork || null,
  };
});
