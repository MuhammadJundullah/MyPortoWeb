"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import Loading from "@/app/_components/Loading";
import BackButton from "@/app/admin/_components/BackButton";
import ExperienceFields from "@/app/admin/_components/ExperienceFields";
import AdminForm from "@/app/admin/_components/AdminForm";

interface Jobdesk {
  description: string;
}

interface WorkExperienceData {
  experience_id: number;
  company_name: string;
  position: string;
  duration: string;
  type: string;
  jobdesks: Jobdesk[];
}

export default function EditWorkExperience() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const experienceId = searchParams.get("id");

  const { toast, showToast } = useToast();
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const [experience, setExperience] = useState({
    company_name: "",
    position: "",
    duration: "",
    type: "",
  });

  const [jobdesks, setJobdesks] = useState<string[]>([""]);

  // Fetch data work experience
  useEffect(() => {
    const fetchExperience = async () => {
      if (!experienceId) {
        showToast("ID pengalaman kerja tidak ditemukan.", "error");
        router.push("/admin/work-experiences");
        return;
      }

      // Hanya fetch data jika experience belum ada
      if (experience.company_name) return;

      try {
        const response = await fetch(`/api/work-experiences?experience_id=${encodeURIComponent(experienceId!)}`);
        const result = await response.json();

        if (result.success) {
          const found = result.data.find(
            (exp: WorkExperienceData) =>
              exp.experience_id === parseInt(experienceId)
          );

          if (found) {
            setExperience({
              company_name: found.company_name,
              position: found.position,
              duration: found.duration,
              type: found.type,
            });
            setJobdesks(
              found.jobdesks.length > 0
                ? found.jobdesks.map((jd: any) => jd.description)
                : [""]
            );
          } else {
            showToast("Pengalaman kerja tidak ditemukan.", "error");
            router.push("/admin/work-experiences");
          }
        }
      } catch {
        showToast("Gagal memuat data pengalaman kerja.", "error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchExperience();
  }, [experienceId, router, showToast, experience.company_name]);

  // Keyboard shortcut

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
      !window.confirm("Apakah Anda yakin ingin memperbarui pengalaman kerja?")
    ) {
      return;
    }

    try {
      setIsSaving(true);

      const payload = {
        experience_id: parseInt(experienceId!),
        company_name: experience.company_name,
        position: experience.position,
        duration: experience.duration,
        type: experience.type,
        jobdesks: validJobdesks.map((desc) => ({ description: desc })),
      };

      const response = await fetch("/api/work-experiences", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!result.success) throw new Error();

      showToast("Pengalaman kerja berhasil diperbarui.", "success");

      // Redirect setelah 1.5 detik
      setTimeout(() => {
        router.push("/admin/work-experiences");
      }, 1500);
    } catch {
      setIsSaving(false);
      showToast("Gagal memperbarui pengalaman kerja.", "error");
    }
  };


  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen w-full">
        <Loading />
      </div>
    );
  }

  return (
    <div className="always-light-page sm:mx-auto sm:w-6xl flex flex-col justify-center text-[#1f2a2a]">
      <div>
        <BackButton href="/admin/work-experiences" />
      </div>

      {isSaving ? (
        <div className="flex items-center justify-center h-screen w-full">
          <Loading />
        </div>
      ) : (
        <AdminForm label="Update Work Experience" onSubmit={handleSubmit} className="py-3">
          <ExperienceFields experience={experience} handleChange={handleChange}
            jobdesks={jobdesks} setJobdesks={setJobdesks} />
        </AdminForm>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
}
