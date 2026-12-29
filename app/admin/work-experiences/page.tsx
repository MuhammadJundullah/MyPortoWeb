"use client";

import { useState } from "react";
import { useAdminList } from "@/hooks/useAdminList";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import Loading from "@/app/_components/Loading";
import { SquarePen, Delete, Briefcase } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter,
} from "@/components/ui/card";
import Header from "../_components/Header";
import { Toast } from "@/app/login/_components/Toast";

interface WorkExperience {
  experience_id: number;
  company_name: string;
  position: string;
  duration: string;
  type: string;
  created_at: string;
  updated_at: string;
}

const ManageWorkExperiences = () => {
  const {
    toast, showToast, filtered: filteredExperiences, setItems: setExperiences,
    searchKeyword, setSearchKeyword, searchInputRef, isLoading,
    isRevalidating, handleRevalidate, error,
  } = useAdminList<WorkExperience>("work-experiences", "pengalaman kerja", ["company_name","position"]);

  const [deleting, setDeleting] = useState<number | null>(null);
  const handleDelete = async (experienceId: number) => {
    if (
      !confirm(
        "Yakin ingin menghapus pengalaman kerja ini beserta seluruh uraian pekerjaannya?"
      )
    )
      return;

    setDeleting(experienceId);
    try {
      const response = await fetch(
        `/api/work-experiences?experience_id=${experienceId}`,
        {
          method: "DELETE",
        }
      );

      const result = await response.json();

      if (result.success) {
        setExperiences((items) => items.filter((item) => item.experience_id !== experienceId));
        showToast("Pengalaman kerja berhasil dihapus.", "success");
      } else {
        throw new Error();
      }
    } catch {
      showToast("Gagal menghapus pengalaman kerja.", "error");
    } finally {
      setDeleting(null);
    }
  };

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <div className="text-red-500 text-center p-4">
          <p>{error}</p>
          <Button
            variant="outline"
            className="mt-4"
            onClick={() => window.location.reload()}>
            Coba Lagi
          </Button>
        </div>
      </div>
    );
  }


  return (
    <div className="w-full">
      <Header
        dynamicText="Pengalaman"
        addLabel="Tambah pengalaman"
        searchKeyword={searchKeyword}
        ref={searchInputRef}
        setSearchKeyword={setSearchKeyword}
        isRevalidating={isRevalidating}
        isRefreshing={false}
        handleRevalidate={handleRevalidate}
        newLink="/admin/work-experiences/add"
      />

      {isLoading ? (
        <Loading />
      ) : filteredExperiences.length === 0 ? (
        <div className="text-center py-20">
          <Briefcase className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <p className="text-gray-500">
            {searchKeyword
              ? "Tidak ada work experience yang cocok."
              : "Belum ada work experience. Tambahkan yang pertama!"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredExperiences.map((exp) => (
            <Card key={exp.experience_id} className="h-full flex flex-col">
              <CardHeader>
                <CardTitle className="line-clamp-2">{exp.position}</CardTitle>
                <CardDescription className="line-clamp-1">
                  {exp.company_name}
                </CardDescription>
              </CardHeader>

              <CardContent className="flex-grow">
                <div className="space-y-3">
                  <div className="text-sm">
                    <p className="text-gray-500">Duration:</p>
                    <p className="font-medium">{exp.duration}</p>
                  </div>

                  <div className="text-sm">
                    <p className="text-gray-500">Type:</p>
                    <p className="font-medium">{exp.type}</p>
                  </div>

                  <div className="text-sm">
                    <p className="text-gray-500">Terakhir diperbarui:</p>
                    <p>
                      {new Date(exp.updated_at).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </CardContent>

              <CardFooter className="flex justify-end gap-2">
                <Button
                  variant="ghost2"
                  className="flex items-center gap-2 hover:cursor-pointer text-red-500"
                  disabled={deleting !== null}
                  onClick={() => handleDelete(exp.experience_id)}>
                  {deleting === exp.experience_id ? <Loading variant="inline" label="Menghapus" /> : <><Delete size={16} /> Hapus</>}
                </Button>

                <Link
                  href={`/admin/work-experiences/edit?id=${exp.experience_id}`}>
                  <Button
                    variant="outline"
                    className="flex items-center gap-2 hover:cursor-pointer border-gray-300">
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

export default ManageWorkExperiences;
