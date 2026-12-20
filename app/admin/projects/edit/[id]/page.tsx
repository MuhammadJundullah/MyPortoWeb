"use client";

import { useEffect, useState, use } from "react";
import Loading from "@/app/_components/Loading";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import BackButton from "@/app/admin/_components/BackButton";
import { ProjectsType } from "@/lib/type";
import ProjectFields from "@/app/admin/_components/ProjectFields";
import AdminForm from "@/app/admin/_components/AdminForm";
import UpdatePhotoInput from "@/app/admin/_components/UpdatePhotoInput";

export default function EditProject({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { toast, showToast } = useToast();
  const [project, setProject] = useState<ProjectsType | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { id } = use(params);


  useEffect(() => {
    const fetchProject = async () => {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/projects?id=${id}`);

        if (!res.ok) throw new Error();

        const data = await res.json();

        setProject(data.data[0]);
      } catch {
        showToast("Gagal memuat data proyek.", "error");
      } finally {
        setIsLoading(false);
      }
    };

    if (id) {
      fetchProject();
    }
  }, [id, showToast]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen mx-10 w-6xl mx-auto">
        <Loading />
      </div>
    );
  }

  if (!project) {
    return <div className="always-light-page px-4 py-6 text-[#1f2a2a]">Proyek tidak ditemukan.</div>;
  }

  // handle file (photo) change state
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 2 * 1024 * 1024;

      if (file.size > maxSize) {
        showToast("Ukuran file maksimal adalah 2 MB.", "error");
        // Anda bisa menambahkan logika lain di sini, seperti mengosongkan input file
        e.target.value = "";
      } else {
        setProject((prev) => (prev ? { ...prev, photo: file } : prev));
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProject((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProject((prev) => (prev ? { ...prev, [name]: value } : prev));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!project) return;

    try {
      setIsLoading(true);
      const formData = new FormData();

      // Append semua field text
      formData.append("judul", project.judul);
      formData.append("desc", project.desc || "");
      formData.append("tech", project.tech || "");
      formData.append("status", project.status || "");

      // Append file hanya jika itu File object (foto baru)
      if (project.photo instanceof File) {
        formData.append("photo", project.photo);
      }

      const res = await fetch(`/api/projects?id=${id}`, {
        method: "PUT",
        body: formData,
      });

      if (res.ok) {
        setIsLoading(false);
        showToast("Proyek berhasil diperbarui.", "success");
      } else {
        setIsLoading(false);
        showToast("Gagal memperbarui proyek.", "error");
      }
    } catch {
      setIsLoading(false);
      showToast("Terjadi kesalahan saat memperbarui proyek.", "error");
    }
  };


  return (
    <div className="always-light-page mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 text-[#1f2a2a] sm:px-6">
      <div>
        <BackButton href="/admin/projects" />
      </div>

      <AdminForm label="Simpan Perubahan" onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
        <ProjectFields project={project} handleChange={handleChange} handleTextareaChange={handleTextareaChange}>
            <UpdatePhotoInput
            id="photo"
            label="Ubah Foto"
            name="photo"
            image={project.photo || null}
            onChange={handleFileChange}
            alt="Project Photo"
          />
          </ProjectFields>
        </AdminForm>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
