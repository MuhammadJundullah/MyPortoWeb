"use client";

import { Star, X } from "lucide-react";
import { useState } from "react";
import MediaTable from "../_components/MediaTable";

export default function ManageProjects() {
  const [showGuide, setShowGuide] = useState(true);
  return (
    <MediaTable resource="projects" title="Proyek">
      {showGuide && (
        <aside aria-label="Panduan Featured Projects" className="mb-6 flex items-start gap-3 border-l-2 border-[#174c43] bg-[#edf2ef] p-4 text-[#174c43] sm:p-5">
          <Star aria-hidden="true" className="mt-0.5 size-5 shrink-0 fill-[#174c43]" />
          <div className="flex-1">
            <h2 className="font-semibold">Pilih proyek unggulan untuk portofolio Anda</h2>
            <p className="mt-1 text-sm leading-6">
              Klik bintang <strong>Featured</strong> pada baris proyek untuk menampilkannya di bagian <strong>Featured Projects</strong>. Klik lagi untuk membatalkan pilihan.
            </p>
            <p className="mt-1 text-sm leading-6">
              Semua proyek berstatus <strong>Published</strong> bisa dilihat lewat <strong>Other Projects</strong>.
            </p>
          </div>
          <button
            type="button"
            aria-label="Tutup panduan Featured Projects"
            onClick={() => setShowGuide(false)}
            className="-m-1 grid size-9 shrink-0 cursor-pointer place-items-center rounded-full transition-colors hover:bg-black/5">
            <X size={18} />
          </button>
        </aside>
      )}
    </MediaTable>
  );
}
