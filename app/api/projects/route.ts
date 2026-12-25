import { readPagination } from "@/lib/pagination";
import { NextRequest } from "next/server";
import { revalidateTag } from "next/cache";
import { Prisma } from "@prisma/client";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { apiResponse, handleError } from "@/lib/api-utils";
import { uploadToCloudinary } from "@/lib/cloudinary";
import { getOwnerId, getReadOwnerId } from "@/lib/portfolio-owner";

const projectSchema = z.object({
  judul: z.string().min(1, "Judul is required"),
  desc: z.string().optional(),
  tech: z.string().optional(),
  status: z.enum(["published", "archived"]),
});

const patchProjectSchema = z.union([
  z.object({ status: z.enum(["draft", "published", "archived"]) }).strict(),
  z.object({ featured: z.boolean() }).strict(),
]);

// checking validate UUID v4
function isValidUUID(uuid: string): boolean {
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

// --- POST /api/projects ---
export async function POST(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) {
    return handleError(null, "Unauthorized", 401);
  }

  try {
    const formData = await req.formData();

    const parsed = projectSchema.safeParse({
      judul: formData.get("judul"),
      desc: formData.get("desc"),
      tech: formData.get("tech") || "",
      status: formData.get("status"),
    });

    if (!parsed.success) {
      return handleError(parsed.error.flatten().fieldErrors, "Invalid input", 400);
    }

    const photo = formData.get("photo");
    if (!(photo instanceof File) || photo.size === 0) {
      return handleError(null, "Foto proyek wajib dilampirkan", 400);
    }
    const photoUrl = await uploadToCloudinary(photo, "myporto/projects");

    await prisma.projects.create({
      data: {
        ...parsed.data,
        category: "General",
        photo: photoUrl,
        ownerId,
      },
    });

    revalidateTag("projects");
    return apiResponse(true, null, "Project created successfully.", 201);
  } catch (error) {
    return handleError(error, "Error creating project");
  }
}

// --- GET /api/projects ---
export async function GET(req: NextRequest) {
  try {
    const pagination = readPagination(req.nextUrl.searchParams);
    if (!pagination) return handleError(null, "Invalid skip or take", 400);
    const searchParams = req.nextUrl.searchParams;
    const id = searchParams.get("id");
    const category = searchParams.get("category");
    const status = searchParams.get("status");
    const ownerId = await getReadOwnerId(req);
    if (ownerId === undefined) return handleError(null, "Portfolio tidak ditemukan.", 404);
    const viewerOwnerId = await getOwnerId(req);

    if (status && !["draft", "published", "archived"].includes(status)) {
      return handleError(
        null,
        "Invalid status value. Must be 'draft', 'published', or 'archived'.",
        400
      );
    }

    let whereClause: Prisma.ProjectsWhereInput = { ownerId };

    if (id) {
      if (!isValidUUID(id)) {
        return handleError(null, "Invalid UUID.", 400);
      }
      whereClause.id = id;
    }
    if (category) whereClause.category = category;
    if (status) whereClause.status = status;
    if (ownerId === null || viewerOwnerId !== ownerId) whereClause.status = "published";

    const projectsData = await prisma.projects.findMany({ ...pagination,
      where: whereClause,
      orderBy: [{ status: "desc" }, { judul: "asc" }, { id: "asc" }],
    });

    if (!projectsData.length) {
      return handleError(null, "Project not found", 404);
    }

    return apiResponse(true, projectsData, "Projects fetched successfully", 200);
  } catch (error: unknown) {
    return handleError(error, "Internal server error");
  }
}

// --- PUT /api/projects?id=:id ---
export async function PUT(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) {
    return handleError(null, "Unauthorized", 401);
  }

  if (!req.body) {
    return handleError(null, "Request body is required", 400);
  }

  try {
    const seacrhParams = req.nextUrl.searchParams;
    const idParam = seacrhParams.get("id");

    if (!idParam) {
      return handleError(null, "UUID id needed.", 400);
    }

    const formData = await req.formData();
    const parsed = projectSchema.safeParse({
      judul: formData.get("judul"),
      desc: formData.get("desc"),
      tech: formData.get("tech") || "",
      status: formData.get("status"),
    });

    if (!parsed.success) {
      return handleError(parsed.error.flatten().fieldErrors, "Invalid input", 400);
    }

    const photoEntry = formData.get("photo");
    const newPhotoFile = photoEntry instanceof File && photoEntry.size > 0 ? photoEntry : null;
    const deletePhotoExplicitly = formData.get("deletePhoto") === "true";

    const currentProject = await prisma.projects.findFirst({
      where: { id: idParam, ownerId },
      select: { id: true, photo: true },
    });

    if (!currentProject) {
      throw new Error("Project not found");
    }

    let finalPhotoUrl: string | null = currentProject.photo;

    if (newPhotoFile) {
      finalPhotoUrl = await uploadToCloudinary(newPhotoFile, "myporto/projects");
    } else if (deletePhotoExplicitly) {
      finalPhotoUrl = null;
    }

    const updatedProject = await prisma.projects.update({
      where: { id: currentProject.id, ownerId },
      data: {
        ...parsed.data,
        photo: finalPhotoUrl,
      },
    });

    revalidateTag("projects");
    return apiResponse(true, updatedProject, "Data berhasil diperbarui", 200);
  } catch (error: unknown) {
    return handleError(error, "Failed update project");
  }
}

// --- PATCH /api/projects?id=:id ---
export async function PATCH(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) {
    return handleError(null, "Unauthorized", 401);
  }

  try {
    const seacrhParams = req.nextUrl.searchParams;
    const id = seacrhParams.get("id");

    if (!id || !isValidUUID(id)) {
      return handleError(null, "Invalid UUID format", 400);
    }

    const parsed = patchProjectSchema.safeParse(await req.json());

    if (!parsed.success) {
      return handleError(parsed.error.flatten().fieldErrors, "Invalid input", 400);
    }

    const updatedProject = await prisma.projects.updateMany({
      where: { id, ownerId },
      data: parsed.data,
    });
    if (!updatedProject.count) return handleError(null, "Project not found", 404);

    revalidateTag("projects");
    return apiResponse(true, { id, ...parsed.data }, "Proyek diperbarui.", 200);
  } catch (error) {
    return handleError(error, "Gagal memperbarui status");
  }
}

// --- DELETE /api/projects?id=:id ---
export async function DELETE(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) {
    return handleError(null, "Unauthorized", 401);
  }

  try {
    const seacrhParams = req.nextUrl.searchParams;
    const id = seacrhParams.get("id");

    if (!id) {
      return handleError(null, "UUID is needed.", 400);
    }

    const projectToDelete = await prisma.projects.findFirst({
      where: { id, ownerId },
      select: { photo: true, id: true },
    });

    if (!projectToDelete) {
      return handleError(null, "Project not found", 404);
    }

    const photoUrl = projectToDelete.photo;

    if (photoUrl) {
      const match = photoUrl.match(/\/v\d+\/(.+)\.\w+$/);
      const publicId = match ? match[1] : null;

      if (publicId) {
        try {
          // No need to destroy from Cloudinary here, as the uploadToCloudinary utility handles deletion.
          // await cloudinary.uploader.destroy(publicId);
        } catch (err) {
          console.error("Failed remove photo on Cloudinary:", err);
        }
      }
    }

    await prisma.projects.delete({
      where: { id: projectToDelete.id },
    });
    await prisma.users.update({ where: { id: ownerId }, data: { updatedAt: new Date() } });

    revalidateTag("projects");
    return apiResponse(true, null, "Project deleted successfully.", 200);
  } catch (error) {
    return handleError(error, "Failed delete project");
  }
}
