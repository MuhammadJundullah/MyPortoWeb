"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Loading from "@/app/_components/Loading";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "@/app/login/_components/Toast";
import { Textarea } from "@/components/ui/textarea";

import { VscRefresh } from "react-icons/vsc";
import { SquarePen, Save, X } from "lucide-react";
import { Input } from "@/components/ui/input"; // Import komponen Input
import ProfileSettings from "./ProfileSettings";

interface About {
  id: string;
  about: string;
  what_i_do: string;
  role: string; // Tambahkan properti role
  createdAt: string;
  updatedAt: string;
}

const ManageAbout = () => {
  const { toast, showToast } = useToast();
  const [aboutData, setAboutData] = useState<About | null>(null);
  const [saving, setSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isRevalidating, setRevalidating] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedAbout, setEditedAbout] = useState({
    about: "",
    what_i_do: "",
    role: "",
  });

  const fetchAboutData = async () => {
    try {
      const response = await fetch("/api/about");
      if (!response.ok) throw new Error("Gagal memuat data profil.");
      const data = await response.json();
      if (data.data && data.data.length > 0) {
        setAboutData(data.data[0]);
        setEditedAbout({
          about: data.data[0].about,
          what_i_do: data.data[0].what_i_do,
          role: data.data[0].role,
        });
      } else {
        setAboutData(null);
      }
    } catch {
      showToast("Gagal memuat data profil.", "error");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchAboutData();
  }, []);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await fetchAboutData();
  };

  const handleRevalidate = async () => {
    try {
      setRevalidating(true);
      const res = await fetch("/api/revalidate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          paths: ["/"],
          tags: ["about"],
        }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      if (data.success) {
        showToast("Data profil berhasil diperbarui.", "success");
      } else {
        throw new Error();
      }
    } catch {
      showToast("Gagal memperbarui data profil.", "error");
    } finally {
      setRevalidating(false);
    }
  };

  const handleUpdate = async () => {
    if (!aboutData) return;

    try {
      setSaving(true);
      const response = await fetch(`/api/about?id=${aboutData.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(editedAbout),
      });

      if (!response.ok) throw new Error();

      const updated = await response.json();
      setAboutData(updated.data);
      setIsEditing(false);
      showToast("Profil berhasil diperbarui.", "success");
    } catch {
      showToast("Gagal memperbarui profil.", "error");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <h1>Profil</h1>
      <ProfileSettings />
      <div className="mb-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#e4e4e0] pt-8">
        <h2 className="text-2xl">Tentang saya</h2>
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing || saving}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition-colors rounded-md hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer">
            {isRefreshing ? <Loading variant="inline" /> : <><VscRefresh className="size-5" /> Muat ulang</>}
          </button>
          <button
            onClick={handleRevalidate}
            disabled={isRevalidating}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 transition-colors rounded-md hover:bg-gray-100 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer">
            {isRevalidating ? <Loading variant="inline" label="Memperbarui" /> : <><VscRefresh className="size-5" /> Perbarui cache</>}
          </button>
        </div>
      </div>

      {isLoading ? (
        <Loading />
      ) : (
        <div className="max-w-3xl">
          {aboutData && (
            <div>
              {!isEditing ? (
                <>
                  <div className="mb-4">
                    <h3 className="font-semibold">Role:</h3>
                    <p className="text-gray-700 mt-1 whitespace-pre-wrap">
                      {aboutData.role}
                    </p>
                  </div>
                  <div className="mb-4">
                    <h3 className="font-semibold">Tentang Saya:</h3>
                    <p className="text-gray-700 mt-1 whitespace-pre-wrap">
                      {aboutData.about}
                    </p>
                  </div>
                  <div className="mb-4">
                    <h3 className="font-semibold">Yang Saya Kerjakan:</h3>
                    <p className="text-gray-700 mt-1 whitespace-pre-wrap">
                      {aboutData.what_i_do}
                    </p>
                  </div>
                  <Button
                    onClick={() => setIsEditing(true)}
                    className="flex items-center gap-2 cursor-pointer">
                    <SquarePen size={16} /> Edit
                  </Button>
                </>
              ) : (
                <>
                  <div className="mb-4">
                    <label htmlFor="role" className="font-semibold">
                      Role:
                    </label>
                    <Input
                      disabled={saving}
                      id="role"
                      value={editedAbout.role}
                      onChange={(e) =>
                        setEditedAbout({
                          ...editedAbout,
                          role: e.target.value,
                        })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="about-me" className="font-semibold">
                      Tentang Saya:
                    </label>
                    <Textarea
                      disabled={saving}
                      id="about-me"
                      value={editedAbout.about}
                      onChange={(e) =>
                        setEditedAbout({
                          ...editedAbout,
                          about: e.target.value,
                        })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div className="mb-4">
                    <label htmlFor="what-i-do" className="font-semibold">
                      Yang Saya Kerjakan:
                    </label>
                    <Textarea
                      disabled={saving}
                      id="what-i-do"
                      value={editedAbout.what_i_do}
                      onChange={(e) =>
                        setEditedAbout({
                          ...editedAbout,
                          what_i_do: e.target.value,
                        })
                      }
                      className="mt-1"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      disabled={saving || isRefreshing} onClick={handleUpdate}
                      className="flex items-center gap-2">
                      {saving ? <Loading variant="inline" label="Menyimpan" /> : <><Save size={16} /> Simpan</>}
                    </Button>
                    <Button
                      variant="outline"
                      disabled={saving} onClick={() => setIsEditing(false)}
                      className="flex items-center gap-2 text-red-500">
                      <X size={16} /> Batal
                    </Button>
                  </div>
                </>
              )}
            </div>
          )}
          {!aboutData && !isLoading && (
            <p className="text-center text-gray-500">
              Belum ada data about. Silakan buat satu data baru.
            </p>
          )}
        </div>
      )}
      {toast && <Toast message={toast.message} type={toast.type} />}
    </div>
  );
};

export default ManageAbout;
