import type { NextRequest } from "next/server";
import { apiResponse, handleError } from "@/lib/api-utils";
import { getOwnerId } from "@/lib/portfolio-owner";
import { readPagination } from "@/lib/pagination";
import prisma from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) return apiResponse(false, null, "Unauthorized", 401);

  const params = req.nextUrl.searchParams;
  const pagination = readPagination(params);
  if (!pagination) return apiResponse(false, null, "Paginasi tidak valid.", 400);
  const { skip = 0, take = 16 } = pagination;
  const query = params.get("q")?.trim();
  const match = query ? { contains: query.replace(/[\\%_]/g, "\\$&"), mode: "insensitive" as const } : undefined;

  try {
    switch (params.get("resource")) {
      case "projects": {
        const rows = await prisma.projects.findMany({
          skip, take,
          where: { ownerId, judul: match },
          select: { id: true, judul: true, photo: true, status: true, featured: true },
          orderBy: [{ status: "desc" }, { judul: "asc" }, { id: "asc" }],
        });
        return apiResponse(true, rows.map(({ judul, ...row }) => ({ ...row, name: judul })), "OK", 200);
      }
      case "certificates": {
        const rows = await prisma.certificates.findMany({
          skip, take,
          where: { ownerId, name: match },
          select: { id: true, name: true, photo: true, status: true, updatedAt: true },
          orderBy: [{ status: "desc" }, { id: "desc" }],
        });
        return apiResponse(true, rows, "OK", 200);
      }
      case "techstacks": {
        const rows = await prisma.techStack.findMany({
          skip, take,
          where: { ownerId, name: match },
          select: { id: true, name: true, image: true },
          orderBy: { id: "asc" },
        });
        return apiResponse(true, rows.map(({ image, ...row }) => ({ ...row, photo: image })), "OK", 200);
      }
      default:
        return apiResponse(false, null, "Daftar tidak valid.", 400);
    }
  } catch (error) {
    return handleError(error, "Gagal memuat daftar.");
  }
}
