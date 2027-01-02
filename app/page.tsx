import { version } from "@/package.json";
import { blogDirectory } from "@/lib/site-url";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { editorialPage } from "./_sections/PortfolioLayout";

const features = [
  {
    title: "Lengkapi profil",
    description: "Tambahkan foto, pendidikan, pengalaman kerja, dan sertifikat yang mendukung keahlianmu.",
  },
  {
    title: "Pilih karya terbaik",
    description: "Tandai proyek unggulan untuk halaman depan dan ceritakan proses kreatifmu lewat blog.",
  },
  {
    title: "Bagikan satu tautan",
    description: "Gunakan alamat dengan username pilihanmu di CV, profil LinkedIn, atau email ke calon klien.",
  },
];

const primaryLink = "inline-flex shrink-0 items-center justify-center gap-3 rounded-md bg-[#174c43] px-5 py-3.5 text-sm font-medium text-white transition-colors hover:bg-[#103830] hover:text-white!";

function PortfolioPreview() {
  return (
    <figure className="min-w-0 rounded-lg border border-[#deded8] bg-white">
      <figcaption className="flex items-center justify-between gap-2 border-b border-[#e4e4e0] px-5 py-4 font-mono text-[11px] text-[#626262] sm:px-8 sm:text-xs">
        myporfolioo.vercel.app/sayidj
        <span className="flex gap-1" aria-hidden="true">
          {[1, 2, 3].map((dot) => <span key={dot} className="size-1.5 rounded-full bg-[#cecec8]" />)}
        </span>
      </figcaption>
      <div className="p-5 sm:p-8">
        <div className="flex items-center gap-4">
          <span className="grid size-14 place-items-center rounded-full bg-[#174c43] font-medium text-white" aria-hidden="true">NA</span>
          <div>
            <p className="text-xl font-medium tracking-tight">Sayid Muhammad J.</p>
            <p className="text-sm text-[#626262]">Desainer grafis</p>
          </div>
        </div>
        <p className="my-6 max-w-sm text-sm leading-6 text-[#626262]">Saya merancang identitas visual dan kemasan untuk bisnis lokal di Bandung.</p>
        <p className="border-t border-[#e4e4e0] py-4 font-mono text-xs text-[#174c43]">Proyek pilihan</p>
        <div className="grid grid-cols-2 gap-4 text-sm font-medium tracking-tight">
          <div>
            <svg viewBox="0 0 200 140" aria-hidden="true" className="mb-3 w-full rounded bg-[#e4eadb]">
              {Array.from({ length: 12 }, (_, i) => (
                <ellipse key={i} cx="100" cy="38" rx="12" ry="26" fill="#174c43" transform={`rotate(${i * 30} 100 70)`} />
              ))}
              <circle cx="100" cy="70" r="16" fill="#efbb58" />
            </svg>
            Studio Kecil
          </div>
          <div>
            <svg viewBox="0 0 200 140" aria-hidden="true" className="mb-3 w-full rounded bg-[#f1d7bd]">
              <circle cx="132" cy="46" r="28" fill="#d6542d" />
              {Array.from({ length: 8 }, (_, i) => (
                <path key={i} d="M-10 146 Q55 16 122 146" transform={`translate(${i * 12} 0)`} stroke="#292721" strokeWidth="6" fill="none" />
              ))}
            </svg>
            Kopi Ruang
          </div>
        </div>
      </div>
    </figure>
  );
}

export default function Home() {
  return (
    <div className={editorialPage}>
      <div className="mx-auto max-w-6xl">
        <header className="flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-[#e4e4e0] py-5">
          <Link href="/" className="text-xl font-semibold tracking-[-0.05em]">MyPorto</Link>
          <nav aria-label="Navigasi utama" className="flex items-center gap-4 text-sm font-medium sm:gap-8">
            <Link href="/login">Masuk</Link>
            <Link href="/register" className="inline-flex items-center gap-1 text-[#174c43] hover:underline">
              Buat portofolio <ArrowUpRight size={16} />
            </Link>
          </nav>
        </header>
        <main>
          <section className="grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:py-24">
            <div>
              <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[1.03] tracking-[-0.06em]">
                Portofolio profesional, <span className="block text-[#174c43]">tanpa ribet.</span>
              </h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed tracking-tight text-[#626262]">
                Satukan karya, pengalaman, dan tulisanmu di satu halaman. Bagikan portofoliomu ke rekruter dan klien lewat satu tautan.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <Link href="/register" className={primaryLink}>
                  Mulai buat portofolio <ArrowRight size={17} />
                </Link>
                <Link href="/login" className="text-sm font-medium underline decoration-[#babab4] underline-offset-4">Saya sudah punya akun</Link>
              </div>
            </div>
            <PortfolioPreview />
          </section>
          <section className="border-y border-[#e4e4e0] py-14 sm:py-20">
            <h2 className="text-3xl font-medium tracking-[-0.045em] sm:text-4xl">Cara membuat portofolio</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-12">
              {features.map(({ title, description }, index) => (
                <li key={title} className="border-t border-[#e4e4e0] pt-5">
                  <span className="font-mono text-sm text-[#174c43]" aria-hidden="true">0{index + 1}</span>
                  <h3 className="mt-4 text-xl font-medium tracking-tight">{title}</h3>
                  <p className="mt-2 leading-7 text-[#626262]">{description}</p>
                </li>
              ))}
            </ol>
          </section>
          <section className="flex flex-col items-start justify-between gap-7 py-14 sm:py-20 md:flex-row md:items-center">
            <h2 className="text-3xl font-medium tracking-[-0.045em] sm:text-4xl">Siap menunjukkan karyamu?</h2>
            <Link href="/register" className={primaryLink}>Buat akun gratis <ArrowRight size={17} /></Link>
          </section>
        </main>
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e4e4e0] py-8 text-sm text-[#626262]">
          <Link href="/" className="font-medium text-[#171717]">MyPorto</Link>
          <Link href={blogDirectory} prefetch={false} className="text-[#174c43] hover:underline">Jelajah blog</Link>
          <p>&copy; {new Date().getFullYear()} MyPorto <span className="ml-2 font-mono text-xs font-normal text-[#626262]">v{version}</span></p>
        </footer>
      </div>
    </div>
  );
}
