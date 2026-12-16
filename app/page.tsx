import Link from "next/link";
import { ArrowRight, BriefcaseBusiness, Globe2, Image, Sparkles } from "lucide-react";

const features = [
  {
    icon: BriefcaseBusiness,
    title: "Semua karya dalam satu tempat",
    description: "Tampilkan proyek, pengalaman, pendidikan, dan sertifikat dengan susunan yang mudah dibaca.",
  },
  {
    icon: Image,
    title: "Personalisasi dengan mudah",
    description: "Tambahkan foto profil dan gambar proyek untuk membuat portofoliomu terasa lebih personal.",
  },
  {
    icon: Globe2,
    title: "Bagikan lewat username",
    description: "Portofoliomu punya alamat sederhana yang mudah dikirim ke rekruter dan klien.",
  },
];

export default function Home() {
  return (
    <main className="w-full overflow-hidden bg-[#f1f3f2] text-[#1f2a2a]">
      <header className="w-full bg-[#0F3D3E] text-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-4 sm:px-8">
        <Link href="/" className="flex items-center gap-2 text-lg font-bold tracking-tight">
          <span className="flex size-9 items-center justify-center rounded-full bg-white/10 text-sm text-white">M</span>
          MyPorto
        </Link>
        <nav className="flex items-center gap-3">
          <Link href="/login" className="rounded-full px-4 py-2 text-sm font-semibold text-white/80 transition hover:bg-white/10 hover:text-white">Masuk</Link>
          <Link href="/register" className="rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-[#0F3D3E] transition hover:bg-[#e8edeb]">Buat portofolio</Link>
        </nav>
        </div>
      </header>

      <section className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-20 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="relative z-10 rounded-[2rem] bg-white p-7 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:p-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-[#e8edeb] px-3.5 py-1.5 text-sm font-semibold text-[#0F3D3E]">
            <Sparkles size={15} /> Portofolio praktis, siap dibagikan
          </div>
          <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-slate-950 sm:text-6xl">
            Portofolio profesional, <span className="text-[#0F3D3E]">tanpa ribet.</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
            MyPorto membantu kamu menyusun pengalaman dan karya menjadi satu halaman portofolio online. Isi informasi yang penting, lalu bagikan tautannya.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/register" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#0F3D3E] px-6 py-3.5 font-semibold text-white transition hover:bg-[#185253]">
              Mulai buat portofolio <ArrowRight size={18} />
            </Link>
            <Link href="/login" className="inline-flex items-center justify-center rounded-full border border-[#dfe5e2] bg-white px-6 py-3.5 font-semibold text-[#344240] transition hover:bg-[#f8f9f8]">
              Saya sudah punya akun
            </Link>
          </div>
          <p className="mt-4 text-sm text-slate-500">Sederhana untuk dibuat. Mudah untuk dibagikan.</p>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="relative rounded-[2rem] border border-white bg-white p-4 shadow-[0_18px_55px_rgba(27,46,43,0.08)] sm:p-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-rose-400" /><span className="size-2.5 rounded-full bg-amber-300" /><span className="size-2.5 rounded-full bg-emerald-400" /></div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs text-slate-500">myporfolioo.vercel.app/namakamu</span>
            </div>
            <div className="px-2 pb-3 pt-7 sm:px-4">
              <div className="flex items-center gap-4">
                <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-[#0F3D3E] text-xl font-bold text-white">NK</div>
                <div><p className="text-xl font-bold text-slate-900">Nama Kamu</p><p className="mt-1 text-sm text-slate-500">Desainer & kreator digital</p></div>
              </div>
              <div className="mt-7 rounded-2xl bg-slate-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Tentang saya</p>
                <p className="mt-2 text-sm leading-6 text-slate-600">Saya senang mengubah ide menjadi pengalaman digital yang bermanfaat.</p>
              </div>
              <div className="mt-6 flex items-center justify-between">
                <p className="font-semibold text-slate-900">Proyek pilihan</p>
                <span className="text-xs text-slate-400">Lihat semua</span>
              </div>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#f1f3f2] p-3"><div className="h-20 rounded-xl bg-white" /><p className="mt-3 text-sm font-semibold text-slate-800">Aplikasi Ruang</p><p className="mt-1 text-xs text-slate-500">Product design</p></div>
                <div className="rounded-2xl bg-[#f1f3f2] p-3"><div className="h-20 rounded-xl bg-white" /><p className="mt-3 text-sm font-semibold text-slate-800">Studio Kecil</p><p className="mt-1 text-xs text-slate-500">Web development</p></div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-4 rounded-2xl border border-[#edf0ee] bg-white px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-xs text-slate-500">Alamat portofolio</p><p className="mt-0.5 text-sm font-semibold text-slate-800">myporfolioo.vercel.app/namakamu</p>
          </div>
        </div>
      </section>

      <section className="bg-[#f1f3f2]">
        <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="inline-flex rounded-full bg-[#e1eae7] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Fokus pada hal penting</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1f2a2a] sm:text-4xl">Semua yang kamu perlukan, tanpa proses yang rumit.</h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map(({ icon: Icon, title, description }) => (
            <article key={title} className="rounded-[1.75rem] border border-[#edf0ee] bg-white p-7 shadow-[0_14px_38px_rgba(27,46,43,0.04)]">
                <span className="flex size-11 items-center justify-center rounded-full bg-[#e8edeb] text-[#0F3D3E]"><Icon size={21} /></span>
                <h3 className="mt-5 text-lg font-bold text-[#1f2a2a]">{title}</h3>
                <p className="mt-2 leading-7 text-[#697674]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-7 rounded-[2rem] bg-white px-7 py-10 shadow-[0_18px_55px_rgba(27,46,43,0.06)] sm:px-12 sm:py-12 md:flex-row md:items-center">
          <div><p className="inline-flex rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Siap menunjukkan karyamu?</p><h2 className="mt-4 text-3xl font-bold tracking-tight text-[#1f2a2a]">Mulai dari satu halaman sederhana.</h2><p className="mt-3 max-w-xl text-[#697674]">Buat akun, lengkapi profil, dan bagikan portofoliomu dengan username pilihanmu.</p></div>
          <Link href="/register" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#0F3D3E] px-6 py-3.5 font-semibold text-white transition hover:bg-[#185253]">Buat akun gratis <ArrowRight size={18} /></Link>
        </div>
        <footer className="flex flex-col items-center justify-between gap-3 py-8 text-sm text-slate-500 sm:flex-row"><Link href="/" className="font-semibold text-slate-700">MyPorto</Link><p>Portofolio sederhana untuk perjalanan profesionalmu.</p><p>MyPorto. &copy; {new Date().getFullYear()}</p></footer>
      </section>
    </main>
  );
}
