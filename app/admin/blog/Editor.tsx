"use client";

import Loading from "@/app/_components/Loading";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { BlogPost } from "@prisma/client";
import UpdatePhotoInput from "../_components/UpdatePhotoInput";

const field = "mt-2 block w-full rounded-xl border border-slate-200 bg-white p-3 font-normal focus:outline-teal-700";

export default function Editor({ post }: { post?: BlogPost }) {
  const router = useRouter();
  const [photo, setPhoto] = useState<string | File | null>(post?.photo ?? null);
  const [busy, setBusy] = useState<"save" | "delete" | null>(null);
  const [error, setError] = useState("");

  async function submit(form?: FormData) {
    if (!form && !confirm("Hapus artikel ini secara permanen?")) return;
    if (form) {
      form.delete("photo");
      if (photo instanceof File) form.set("photo", photo);
      if (!photo) form.set("removePhoto", "true");
    }
    setBusy(form ? "save" : "delete");
    setError("");
    try {
      const response = await fetch(post ? `/api/blog?id=${post.id}` : "/api/blog", {
        method: !form ? "DELETE" : post ? "PUT" : "POST",
        body: form,
      });
      if (!response.ok) {
        setError((await response.json()).message);
        setBusy(null);
        return;
      }
      router.replace("/admin/blog");
      router.refresh();
    } catch {
      setError("Permintaan gagal. Periksa koneksi dan coba lagi.");
      setBusy(null);
    }
  }

  return (
    <form className="mx-auto max-w-3xl"
      onSubmit={event => { event.preventDefault(); void submit(new FormData(event.currentTarget)); }}>
      <Link href="/admin/blog" className="text-sm font-semibold">← Semua artikel</Link>
      <h1 className="my-6 text-3xl font-bold">{post ? "Edit artikel" : "Tulis artikel"}</h1>
      <fieldset disabled={busy !== null} className="grid min-w-0 gap-5 text-sm font-semibold">
        <label>Judul<input className={field} name="title" required maxLength={160} defaultValue={post?.title} /></label>
        <label>Kategori (opsional)<input className={field} name="category" maxLength={60} defaultValue={post?.category ?? ""} /></label>
        <label>Ringkasan (opsional)<textarea className={field} name="summary" rows={3} maxLength={300} defaultValue={post?.summary ?? ""} /></label>
        <UpdatePhotoInput id="blog-photo" name="photo" label="Foto sampul (opsional)" alt="Pratinjau sampul"
          image={photo} accept="image/jpeg,image/png"
          onChange={event => setPhoto(event.target.files?.[0] ?? null)} />
        {photo && <button type="button" className="w-fit text-red-700" onClick={event => {
          const input = event.currentTarget.form?.elements.namedItem("photo");
          if (input instanceof HTMLInputElement) input.value = "";
          setPhoto(null);
        }}>Hapus foto sampul</button>}
        <label>Isi artikel (teks atau HTML)
          <textarea className={field + " font-mono text-base leading-7"} name="content" rows={14} required maxLength={100000}
            aria-describedby="content-help" placeholder="<h2>Pendahuluan</h2> <p>Isi artikel...</p>" defaultValue={post?.content} />
          <span id="content-help" className="mt-2 block font-normal leading-6 text-slate-600">
            Gunakan HTML untuk judul, paragraf, daftar, kutipan, tautan, dan kode. Contoh: <code>{"<p>Teks <strong>tebal</strong></p>"}</code>.
            Skrip, gaya khusus, dan gambar di dalam isi tidak ditampilkan.
          </span>
        </label>
        <label>Status<select name="status" className={field} defaultValue={post?.publishedAt ? "published" : "draft"}>
          <option value="draft">Draf · Hanya Anda</option>
          <option value="published">Terbit · Publik</option>
        </select></label>
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button type="submit" className="admin-primary">{busy === "save" ? <Loading variant="inline" label="Menyimpan" /> : "Simpan artikel"}</button>
          {post && <button type="button" className="text-red-700" onClick={() => submit()}>{busy === "delete" ? <Loading variant="inline" label="Menghapus" /> : "Hapus artikel"}</button>}
        </div>
      </fieldset>
    </form>
  );
}
