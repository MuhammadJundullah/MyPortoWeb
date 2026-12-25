"use client";

import { useAdminList } from "@/hooks/useAdminList";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Loading from "@/app/_components/Loading";
import StatusDropdown from "../_components/StatusDropdown";
import { SquarePen, Delete, Star, X } from "lucide-react";
import { useState } from "react";
import Header from "@/app/admin/_components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Toast } from "@/app/login/_components/Toast";
import { ProjectsType } from "@/lib/type";

const ManageProjects = () => {
  const {
    toast, showToast, filtered: filteredProjects, setItems: setProjects,
    searchKeyword, setSearchKeyword, searchInputRef, isLoading, setIsLoading,
    isRevalidating, handleRevalidate, isRefreshing, handleRefresh,
  } = useAdminList<ProjectsType & { featured: boolean }>("projects", "proyek", ["judul"]);
  const [savingFeatured, setSavingFeatured] = useState<string | null>(null);
  const [showFeaturedGuide, setShowFeaturedGuide] = useState(true);

  const handleDelete = async (id: string) => {
    if (!confirm("Yakin ingin menghapus proyek ini?")) return;

    try {
      setIsLoading(true);
      const response = await fetch(`/api/projects?id=${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error();
      setProjects((items) => items.filter((item) => item.id !== id));
      showToast("Proyek berhasil dihapus.", "success");
    } catch {
      showToast("Gagal menghapus proyek.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  const updateProject = async (
    id: string,
    change: { status: ProjectsType["status"] } | { featured: boolean }
  ) => {
    if ("featured" in change) setSavingFeatured(id);
    try {
      const response = await fetch(`/api/projects?id=${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(change),
      });

      if (!response.ok) {
        throw new Error("Gagal memperbarui status");
      }

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project.id === id ? { ...project, ...change } : project
        )
      );

      showToast("featured" in change
        ? (change.featured ? "Ditambahkan ke Featured Projects." : "Dikeluarkan dari Featured Projects.")
        : (change.status === "published" ? "Proyek diterbitkan." : "Proyek diarsipkan."), "success");
    } catch {
      showToast("Gagal memperbarui proyek.", "error");
      await handleRefresh();
    } finally {
      if ("featured" in change) setSavingFeatured(null);
    }
  };


  return (
    <div className="mx-auto sm:px-4 max-w-6xl min-h-screen">
      <Header
        dynamicText="Projects"
        searchKeyword={searchKeyword}
        ref={searchInputRef}
        setSearchKeyword={setSearchKeyword}
        isRevalidating={isRevalidating}
        isRefreshing={isRefreshing}
        handleRevalidate={handleRevalidate}
        newLink="/admin/projects/add"
      />

      {showFeaturedGuide && (
        <aside aria-label="Panduan Featured Projects" className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-amber-950 sm:p-5">
          <Star aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-amber-400 text-amber-600" />
          <div className="flex-1">
            <h2 className="font-semibold">Pilih proyek unggulan untuk portofolio Anda</h2>
            <p className="mt-1 text-sm leading-6">
              Klik bintang <strong>Featured</strong> pada kartu proyek untuk menampilkannya di bagian <strong>Featured Projects</strong>. Klik lagi untuk membatalkan pilihan.
            </p>
            <p className="mt-1 text-sm leading-6">
              Hanya proyek berstatus <strong>Published</strong> yang tampil. Pengunjung tetap bisa melihat semua proyek yang diterbitkan melalui tombol <strong>Other Projects</strong>.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup panduan Featured Projects"
            onClick={() => setShowFeaturedGuide(false)}
            className="-m-1 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-amber-100">
            <X size={18} />
          </button>
        </aside>
      )}

      {isLoading ? (
        <div className="text-center py-20 my-20">
          <div className="text-center py-10">
            <div className="flex items-center justify-center ">
              <Loading />
            </div>
          </div>
        </div>
      ) : filteredProjects.length === 0 ? (
        <div className="text-center py-20 my-20">
          <div className="text-center py-10">
            <p className="text-gray-500">
              {searchKeyword
                ? "Tidak ada proyek yang cocok."
                : "Anda belum membuat proyek apapun."}
            </p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project) => (
            <Card
              key={project.id}
              className="h-full flex flex-col dark:bg-gray-600 ">
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="break-words min-w-0">{project.judul}</CardTitle>
                  <button
                    type="button"
                    aria-label={`Featured — ${project.judul}`}
                    aria-pressed={project.featured}
                    disabled={savingFeatured !== null}
                    onClick={() => updateProject(project.id, { featured: !project.featured })}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition hover:border-amber-400 aria-pressed:border-amber-300 aria-pressed:bg-amber-50 aria-pressed:text-amber-900 disabled:opacity-60">
                    <Star size={15} fill={project.featured ? "#fbbf24" : "none"} />
                    {savingFeatured === project.id ? "Menyimpan…" : "Featured"}
                  </button>
                </div>
              </CardHeader>

              <CardContent className="flex-grow">
                <div className="space-y-4">
                  {typeof project.photo === "string" && project.photo && (
                    <Image src={project.photo} alt={project.judul} width={640} height={256} sizes="(max-width: 640px) 95vw, (max-width: 1279px) 45vw, 360px" className="h-40 w-full rounded-md object-cover" />
                  )}
                  {project.desc && <p className="line-clamp-3 text-sm">{project.desc.replace(/<[^>]*>/g, " ")}</p>}
                  <div className="flex items-center justify-start gap-3 pb-5">
                    <span className="text-sm text-gray-500">
                      Status:
                    </span>
                    <StatusDropdown
                      currentStatus={project.status}
                      onStatusChange={(newStatus) =>
                        updateProject(project.id, { status: newStatus })
                      }
                    />
                  </div>

                </div>
              </CardContent>

              <CardFooter className="flex justify-end gap-2">
                <Button
                  variant="ghost2"
                  className="flex items-center gap-2 hover:cursor-pointer text-red-500"
                  onClick={() => handleDelete(project.id)}>
                  <Delete size={16} />
                  Hapus
                </Button>

                <Link href={`/admin/projects/edit/${project.id}`}>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 hover:cursor-pointer border-gray-300 ">
                    <SquarePen size={16} />
                    Edit
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default ManageProjects;
