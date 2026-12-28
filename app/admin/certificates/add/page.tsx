"use client";

import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import Loading from "@/app/_components/Loading";
import BackButton from "@/app/admin/_components/BackButton";
import PhotoUpload from "@/app/admin/_components/PhotoUpload";
import CertificateFields from "@/app/admin/_components/CertificateFields";
import AdminForm from "@/app/admin/_components/AdminForm";

export default function AddCertificate() {
  const { toast, showToast } = useToast();

  const [isLoading, setIsLoading] = useState(false);



  const [certificate, setCertificate] = useState({
    name: "",
    desc: "",
    date: "",
    photo: null as File | null,
    status: "",
    site: "",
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
        setCertificate((prev) => ({ ...prev, photo: e.target.files![0] }));
      }
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setCertificate((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!window.confirm("Apakah Anda yakin ingin menambahkan sertifikat?")) {
      return;
    }

    try {
      setIsLoading(true);
      const formData = new FormData();

      formData.append("name", certificate.name);
      formData.append("desc", certificate.desc);
      formData.append("date", certificate.date);
      formData.append("site", certificate.site);
      formData.append("status", certificate.status);

      if (certificate.photo) {
        formData.append("photo", certificate.photo);
      }

      const response = await fetch(`/api/certificates`, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Gagal membuat certificate");
      }

      setIsLoading(false);
      showToast("Sertifikat berhasil ditambahkan.", "success");
      setCertificate({
        name: "",
        desc: "",
        photo: null,
        date: "",
        site: "",
        status: "",
      });
    } catch {
      setIsLoading(false);
      showToast("Gagal menambahkan sertifikat.", "error");
    }
  };


  return (
    <div className="mx-auto w-full max-w-3xl">
      <div>
        <BackButton href="/admin/certificates" />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center py-20 w-full">
          <Loading />
        </div>
      ) : (
        <AdminForm label="Tambah sertifikat" onSubmit={handleSubmit}>
          <h1 className="mb-9">Tambah sertifikat</h1>
          <CertificateFields certificate={certificate} onChange={handleChange}>
            <PhotoUpload
              id="photo"
              label="Foto Sertifikat"
              name="photo"
              onChange={handleFileChange}
              accept="image/png, image/jpeg"
              hint="*Hanya format .png atau .jpeg, max. 2 MB"
              required
            />
          </CertificateFields>
        </AdminForm>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
