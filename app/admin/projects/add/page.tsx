"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import Loading from "@/app/_components/Loading";
import PhotoUpload from "../../_components/PhotoUpload";
import BackButton from "../../_components/BackButton";
import ProjectFields from "@/app/admin/_components/ProjectFields";
import AdminForm from "@/app/admin/_components/AdminForm";

export default function AddProject() {
  const { toast, showToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);



  const [project, setProject] = useState({
    judul: "",
    photo: null as File | null,
    status: "",
    desc: "",
    tech: "",
  });

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const maxSize = 2 * 1024 * 1024; // 2 MB dalam bytes

      if (file.size > maxSize) {
                showToast("Ukuran file maksimal adalah 2 MB.", "error");
        // Anda bisa menambahkan logika lain di sini, seperti mengosongkan input file
        e.target.value = "";
      } else {
        setProject((prev) => ({ ...prev, photo: file }));
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setProject((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!project.photo) {
      showToast("Foto proyek wajib dilampirkan.", "error");
      return;
    }

    if (!window.confirm("Apakah Anda yakin ingin menambahkan proyek?")) {
      return;
    }

    try {
      setIsLoading(true);
      // Membuat FormData object
      const formData = new FormData();

      // Menambahkan field-text ke FormData
      formData.append("judul", project.judul);
      formData.append("desc", project.desc);
      formData.append("tech", project.tech);
      formData.append("status", project.status);

      // Menambahkan file photo jika ada
      if (project.photo) {
        formData.append("photo", project.photo);
      }

      // Mengirim request ke API
      const response = await fetch(`/api/projects`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Gagal membuat project");
      }

      setIsLoading(false);
      showToast("Proyek berhasil ditambahkan.", "success");
      setProject({
        judul: "",
        photo: null,
        status: "",
        desc: "",
        tech: "",
      });
    } catch {
      setIsLoading(false);
      showToast("Gagal menambahkan proyek.", "error");
    }
  };


  return (
    <div className="always-light-page mx-auto flex w-full max-w-6xl flex-col justify-center px-4 py-6 sm:px-6">
      <div>
        <BackButton href="/admin/projects" />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-screen w-full">
          <Loading />
        </div>
      ) : (
        <AdminForm label="Tambah proyek" onSubmit={handleSubmit} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm sm:p-8">
          <ProjectFields project={project} handleChange={handleChange} handleTextareaChange={handleTextareaChange}>
            <PhotoUpload
              id="image"
              label="Lampirkan Foto"
              name="image"
              onChange={handleFileChange}
              accept="image/png, image/jpeg"
              hint="*Hanya format .png atau .jpeg"
            />
          </ProjectFields>
        </AdminForm>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
