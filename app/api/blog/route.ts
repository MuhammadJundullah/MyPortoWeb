import { NextRequest } from "next/server";
import { z } from "zod";
import prisma from "@/lib/prisma";
import { getOwnerId } from "@/lib/portfolio-owner";
import { apiResponse, handleError } from "@/lib/api-utils";
import { uploadToCloudinary } from "@/lib/cloudinary";

const article = z.object({
  title: z.string().trim().min(1).max(160),
  category: z.string().trim().max(60),
  summary: z.string().trim().max(300),
  content: z.string().trim().min(1).max(100000),
  status: z.enum(["draft", "published"]),
});

async function save(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) return handleError(null, "Silakan masuk kembali.", 401);
  try {
    const id = req.nextUrl.searchParams.get("id");
    const current = req.method === "PUT" && id
      ? await prisma.blogPost.findUnique({ where: { id, ownerId } }) : null;
    if (req.method === "PUT" && !current) return handleError(null, "Artikel tidak ditemukan.", 404);

    const form = await req.formData();
    const parsed = article.safeParse(Object.fromEntries(form));
    if (!parsed.success) return handleError(null, "Periksa judul, isi, dan panjang teks artikel.", 400);
    const { status, title, category, summary, content } = parsed.data;
    const file = form.get("photo");
    let photo = form.get("removePhoto") === "true" ? null : current?.photo ?? null;
    if (file instanceof File && file.size) {
      if (form.getAll("photo").length > 1 || file.size > 2097152 || !["image/jpeg", "image/png"].includes(file.type)) {
        return handleError(null, "Pilih satu foto JPG atau PNG maksimal 2 MB.", 400);
      }
      photo = await uploadToCloudinary(file, "myporto/blog");
      if (!photo) return handleError(null, "Foto gagal diunggah.", 502);
    }
    const data = {
      title, content, category: category || null, summary: summary || null, photo,
      publishedAt: status === "published" ? current?.publishedAt ?? new Date() : null,
    };
    const post = current
      ? await prisma.blogPost.update({ where: { id: current.id, ownerId }, data })
      : await prisma.blogPost.create({ data: { ...data, ownerId } });
    return apiResponse(true, { id: post.id }, "Artikel tersimpan.", current ? 200 : 201);
  } catch (error) {
    return handleError(error, "Gagal menyimpan artikel.");
  }
}

export { save as POST, save as PUT };

export async function DELETE(req: NextRequest) {
  const ownerId = await getOwnerId(req);
  if (!ownerId) return handleError(null, "Silakan masuk kembali.", 401);
  const id = req.nextUrl.searchParams.get("id");
  if (!id) return handleError(null, "ID artikel diperlukan.", 400);
  try {
    const result = await prisma.blogPost.deleteMany({ where: { id, ownerId } });
    if (!result.count) return handleError(null, "Artikel tidak ditemukan.", 404);
    return apiResponse(true, null, "Artikel dihapus.", 200);
  } catch (error) {
    return handleError(error, "Gagal menghapus artikel.");
  }
}
