"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import Loading from "@/app/_components/Loading";
import BackButton from "@/app/admin/_components/BackButton";
import ExperienceFields from "@/app/admin/_components/ExperienceFields";
import AdminForm from "@/app/admin/_components/AdminForm";

export default function AddWorkExperience() {
  const router = useRouter();
  const { toast, showToast } = useToast();
  const [isLoading, setIsLoading] = useState(false);


  const [experience, setExperience] = useState({
    company_name: "",
    position: "",
    duration: "",
    type: "",
  });

  const [jobdesks, setJobdesks] = useState<string[]>([""]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setExperience((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validasi jobdesks
    const validJobdesks = jobdesks.filter((jd) => jd.trim() !== "");
    if (validJobdesks.length === 0) {
      showToast("Minimal harus ada satu uraian pekerjaan.", "error");
      return;
    }

    if (
      !window.confirm("Apakah Anda yakin ingin menambahkan pengalaman kerja?")
    ) {
      return;
    }

    try {
      setIsLoading(true);

      const payload = {
        company_name: experience.company_name,
        position: experience.position,
        duration: experience.duration,
        type: experience.type,
        jobdesks: validJobdesks.map((desc) => ({ description: desc })),
      };

      const response = await fetch("/api/work-experiences", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!result.success) throw new Error();

      showToast("Pengalaman kerja berhasil ditambahkan.", "success");

      // Redirect setelah 1.5 detik
      setTimeout(() => {
        router.push("/admin/work-experiences");
      }, 1500);
    } catch {
      setIsLoading(false);
      showToast("Gagal menambahkan pengalaman kerja.", "error");
    }
  };


  return (
    <div className="sm:mx-auto sm:w-6xl flex flex-col justify-center text-black">
      <div>
        <BackButton href="/admin/work-experiences" />
      </div>

      {isLoading ? (
        <div className="flex items-center justify-center h-screen w-full">
          <Loading />
        </div>
      ) : (
        <AdminForm label="Tambah Work Experience" onSubmit={handleSubmit} className="py-3">
          <ExperienceFields experience={experience} handleChange={handleChange}
            jobdesks={jobdesks} setJobdesks={setJobdesks} />
        </AdminForm>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
