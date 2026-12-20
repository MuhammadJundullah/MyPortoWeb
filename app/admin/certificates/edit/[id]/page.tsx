"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Loading from "@/app/_components/Loading";
import BackButton from "@/app/admin/_components/BackButton";
import UpdatePhotoInput from "@/app/admin/_components/UpdatePhotoInput";
import CertificateFields from "@/app/admin/_components/CertificateFields";
import AdminForm from "@/app/admin/_components/AdminForm";
import { Toast } from "@/app/login/_components/Toast";
import { useToast } from "@/hooks/use-toast";
import type { CertificatesType } from "@/lib/type";

export default function EditCertificate({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { toast, showToast } = useToast();
  const [certificate, setCertificate] = useState<CertificatesType | null>(null);
  const [photo, setPhoto] = useState<File | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/certificates?id=${id}`)
      .then(async (response) => {
        if (!response.ok) throw new Error("Sertifikat tidak ditemukan");
        const result = await response.json();
        const record = Array.isArray(result.data) ? result.data[0] : result.data;
        if (!record) throw new Error("Sertifikat tidak ditemukan");
        setCertificate({ ...record, date: new Date(record.date).toISOString().slice(0, 10) });
      })
      .catch(() => showToast("Gagal memuat data sertifikat.", "error"))
      .finally(() => setIsLoading(false));
  }, [id, showToast]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!certificate) return;
    setIsLoading(true);
    try {
      // Read the submitted values from the form to ensure the latest edits are saved.
      const body = new FormData(event.currentTarget);
      if (photo) body.append("photo", photo);
      const response = await fetch(`/api/certificates?id=${id}`, { method: "PUT", body });
      if (!response.ok) {
        const result = await response.json();
        throw new Error(result.message || "Gagal memperbarui sertifikat");
      }
      showToast("Sertifikat berhasil diperbarui.", "success");
      router.push("/admin/certificates");
    } catch {
      showToast("Gagal memperbarui sertifikat.", "error");
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading && !certificate) return <div className="always-light-page flex h-screen items-center justify-center"><Loading /></div>;
  if (!certificate) return <p className="always-light-page p-8">Sertifikat tidak ditemukan.</p>;

  const change = (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setCertificate((current) => current ? { ...current, [event.target.name]: event.target.value } : current);
  };

  return <div className="always-light-page mx-auto w-full max-w-6xl px-4 py-6 text-[#1f2a2a] sm:px-6">
    <BackButton href="/admin/certificates" />
    <AdminForm label="Simpan Perubahan" onSubmit={handleSubmit} className="mt-4 rounded-2xl border border-gray-200 bg-white p-5 text-[#1f2a2a] shadow-sm sm:p-8">
      <CertificateFields certificate={certificate} onChange={change} editing>
            <UpdatePhotoInput id="photo" label="Ubah Foto" name="photo" image={certificate.photo} alt={certificate.name} onChange={(event) => setPhoto(event.target.files?.[0] || null)} />
          </CertificateFields>
        </AdminForm>
    {toast && <Toast message={toast.message} type={toast.type} />}
  </div>;
}
