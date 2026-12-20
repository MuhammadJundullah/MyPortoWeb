"use client";

import { useAdminList } from "@/hooks/useAdminList";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Loading from "@/app/_components/Loading";
import StatusDropdown from "../_components/StatusDropdown";
import { SquarePen, Delete } from "lucide-react";
import Header from "@/app/admin/_components/Header";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Toast } from "@/app/login/_components/Toast";
import { ProjectsType } from "@/lib/type";

const ManageProjects = () => {
  const {
    toast, showToast, filtered: filteredProjects, setItems: setProjects,
    searchKeyword, setSearchKeyword, searchInputRef, isLoading, setIsLoading,
    isRevalidating, handleRevalidate, isRefreshing, handleRefresh,
  } = useAdminList<ProjectsType>("projects", "proyek", ["judul"]);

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

  // handle update status only
  const handleStatusUpdate = async (
    id: string,
    newStatus: "published" | "archived"
  ) => {
    try {
      const response = await fetch(`/api/projects?id=${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (!response.ok) {
        throw new Error("Gagal memperbarui status");
      }

      setProjects((prevProjects) =>
        prevProjects.map((project) =>
          project.id === id ? { ...project, status: newStatus } : project
        )
      );

      showToast(`Status proyek berhasil diubah menjadi ${newStatus === "published" ? "diterbitkan" : "diarsipkan"}.`, "success");
    } catch {
      showToast("Gagal memperbarui status proyek.", "error");
      await handleRefresh();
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
                <CardTitle>{project.judul}</CardTitle>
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
                        handleStatusUpdate(project.id, newStatus)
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
