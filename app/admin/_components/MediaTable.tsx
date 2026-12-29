"use client";

import { ChevronLeft, ChevronRight, Eye, SquarePen, Star, Trash2, X } from "lucide-react";
import Loading from "@/app/_components/Loading";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type ReactNode } from "react";
import { Toast } from "@/app/login/_components/Toast";
import { useAdminList } from "@/hooks/useAdminList";
import Header from "./Header";
import StatusDropdown from "./StatusDropdown";

type Props = {
  resource: "projects" | "certificates" | "techstacks";
  title: string;
  children?: ReactNode;
};

type Row = {
  id: string | number;
  name: string;
  photo: string | null;
  status?: "published" | "archived" | "draft" | null;
  featured?: boolean;
  updatedAt?: string | null;
};

type Change = { status: "published" | "archived" } | { featured: boolean };
const action = "inline-flex min-h-10 items-center gap-1.5 text-sm hover:underline underline-offset-4 disabled:opacity-40";

export default function MediaTable({ resource, title, children }: Props) {
  const label = title.toLowerCase();
  const {
    toast, showToast, filtered: rows, setItems, searchKeyword, setSearchKeyword,
    searchInputRef, isLoading, error, isRevalidating, handleRevalidate,
    isRefreshing, handleRefresh, page, setPage, hasNext,
  } = useAdminList<Row>(resource, label);
  const showPagination = page > 1 || hasNext;
  const [busy, setBusy] = useState<{ id: Row["id"]; label: string } | null>(null);
  const [preview, setPreview] = useState<Row | null>(null);
  const [imageState, setImageState] = useState<"loading" | "ready" | "error">("loading");
  const dialog = useRef<HTMLDialogElement>(null);

  async function save(row: Row, change?: Change) {
    if (busy !== null) return;
    if (!change && !confirm(`Hapus ${label} “${row.name}”?`)) return;
    setBusy({ id: row.id, label: change ? "Menyimpan" : "Menghapus" });
    try {
      const response = await fetch(`/api/${resource}?id=${row.id}`, change ? {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(change),
      } : { method: "DELETE" });
      if (!response.ok) throw new Error();
      if (change && "featured" in change) {
        setItems(items => items.map(item => item.id === row.id ? { ...item, ...change } : item));
        showToast(change.featured ? "Proyek ditandai sebagai unggulan." : "Proyek tidak lagi diunggulkan.", "success");
      } else {
        // Status changes affect ordering. Deletions can move a row from the next page.
        await handleRefresh();
        showToast(`${title} berhasil ${change ? "diperbarui" : "dihapus"}.`, "success");
      }
    } catch {
      showToast(`Gagal ${change ? "memperbarui" : "menghapus"} ${label}.`, "error");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div className="w-full">
      <Header dynamicText={title} addLabel={`Tambah ${label}`} ref={searchInputRef}
        searchKeyword={searchKeyword} setSearchKeyword={setSearchKeyword}
        isRevalidating={isRevalidating} isRefreshing={isRefreshing}
        handleRevalidate={handleRevalidate} newLink={`/admin/${resource}/add`} />
      {children}
      {isLoading ? (
        <Loading />
      ) : error || !rows.length ? (
        <div role="status" className="border-t py-16 text-center text-sm text-[#626262]">
          {error || (searchKeyword.trim() ? `Tidak ada ${label} yang cocok.` : `Belum ada ${label}.`)}
          {error && <button className="ml-3 underline" onClick={() => handleRefresh()}>Coba lagi</button>}
        </div>
      ) : (
        <>
          <table aria-label={`Daftar ${label}`} className={`block w-full text-left text-sm lg:table ${showPagination ? "border-t" : "border-y"}`}>
            <thead className="max-lg:sr-only">
              <tr className="border-b text-[#626262] [&>th]:py-4 [&>th]:font-medium">
                <th scope="col">{title}</th>
                {resource === "projects" && <th scope="col" className="lg:min-w-32">Unggulan</th>}
                {resource === "certificates" && <th scope="col">Diperbarui</th>}
                {resource !== "techstacks" && <th scope="col">Status</th>}
                <th scope="col" className="text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="max-lg:block">
              {rows.map(row => (
                <tr key={row.id} className="border-b last:border-0 hover:bg-black/[0.015] max-lg:flex max-lg:flex-wrap max-lg:items-center max-lg:gap-x-5 max-lg:gap-y-2 max-lg:py-4 lg:[&>*]:py-3">
                  <th scope="row" className="w-full font-medium leading-6 [overflow-wrap:anywhere] lg:pr-6">{row.name}</th>
                  {resource === "projects" && (
                    <td className="lg:pr-6">
                      <button type="button" aria-label={`Featured — ${row.name}`} aria-pressed={row.featured}
                        disabled={busy !== null} onClick={() => save(row, { featured: !row.featured })}
                        className="flex min-h-9 items-center gap-2 text-[#626262] aria-pressed:text-[#174c43] disabled:opacity-50">
                        <Star size={16} fill={row.featured ? "currentColor" : "none"} /> Featured
                      </button>
                    </td>
                  )}
                  {resource === "certificates" && (
                    <td className="whitespace-nowrap text-[#626262] lg:pr-6">
                      <span className="lg:hidden">Diperbarui </span>
                      {row.updatedAt ? new Date(row.updatedAt).toLocaleDateString("id-ID", { dateStyle: "medium" }) : "—"}
                    </td>
                  )}
                  {resource !== "techstacks" && (
                    <td className="lg:pr-6">
                      <StatusDropdown currentStatus={row.status ?? "archived"} onStatusChange={status => save(row, { status })} />
                    </td>
                  )}
                  <td className="max-lg:w-full">
                    {busy?.id === row.id ? (
                      <div className="flex min-h-10 items-center whitespace-nowrap lg:justify-end">
                        <Loading variant="inline" label={busy.label} />
                      </div>
                    ) : (
                      <div className="flex flex-wrap items-center gap-x-4 whitespace-nowrap lg:flex-nowrap lg:justify-end">
                        {row.photo && (
                          <button className={action} onClick={() => { setImageState("loading"); setPreview(row); dialog.current?.showModal(); }}>
                            <Eye size={16} /> Pratinjau
                          </button>
                        )}
                        <Link prefetch={false} className={action} href={`/admin/${resource}/edit/${row.id}`}>
                          <SquarePen size={15} /> Edit
                        </Link>
                        <button className={`${action} text-red-700`} disabled={busy !== null} onClick={() => save(row)}>
                          <Trash2 size={15} /> Hapus
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {showPagination && (
            <nav aria-label={`Halaman ${label}`} className="mt-4 flex flex-wrap items-center justify-between gap-2 text-sm">
              <span aria-live="polite">Halaman {page}</span>
              <div className="flex gap-4">
                <button className={action} disabled={page === 1 || busy !== null} onClick={() => setPage(page - 1)}>
                  <ChevronLeft size={16} /> Sebelumnya
                </button>
                <button className={action} disabled={!hasNext || busy !== null} onClick={() => setPage(page + 1)}>
                  Berikutnya <ChevronRight size={16} />
                </button>
              </div>
            </nav>
          )}
        </>
      )}
      <dialog ref={dialog} onClose={() => setPreview(null)} aria-labelledby="preview-title"
        className="m-auto w-[92vw] max-w-3xl rounded-lg bg-white p-5 backdrop:bg-black/60">
        <div className="mb-4 flex items-center justify-between gap-4">
          <h2 id="preview-title" className="[overflow-wrap:anywhere]">{preview?.name}</h2>
          <button aria-label="Tutup pratinjau" className="p-2" onClick={() => dialog.current?.close()}><X size={20} /></button>
        </div>
        {preview && imageState === "loading" && <Loading label="Memuat gambar" />}
        {preview && imageState === "error" && <p role="alert">Gambar gagal dimuat.</p>}
        {preview?.photo && imageState !== "error" && (
          <Image src={preview.photo} alt={preview.name} width={1024} height={768} sizes="(max-width: 840px) 92vw, 768px"
            loading="eager" onLoad={() => setImageState("ready")} onError={() => setImageState("error")}
            className={imageState === "ready" ? "mx-auto h-auto max-h-[70vh] w-auto object-contain" : "hidden"} />
        )}
      </dialog>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
