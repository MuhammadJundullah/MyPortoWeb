import { Clock3, Hammer, Sparkles } from "lucide-react";

export const metadata = {
  title: "Sedang Maintenance | MyPorto",
  description: "MyPorto sedang menjalani pemeliharaan. Silakan kembali beberapa saat lagi.",
};

export default function MaintenancePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f9f7] px-5 py-12">
      <section className="grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#1f2a2a]/10 bg-white shadow-[0_18px_55px_rgba(27,46,43,0.09)] sm:grid-cols-2">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-[#e9f1ed] p-10 sm:min-h-[26rem]">
          <div aria-hidden="true" className="absolute -left-12 -top-12 size-48 rounded-full border border-[#1f2a2a]/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-12 size-64 rounded-full border border-[#1f2a2a]/10" />
          <Sparkles aria-hidden="true" className="absolute right-10 top-10 size-6 text-[#648578]" />
          <div className="relative flex size-48 items-center justify-center rounded-full border border-[#1f2a2a]/10 bg-white/70 shadow-[0_15px_40px_rgba(27,46,43,0.08)]">
            <Hammer aria-hidden="true" className="size-24 -rotate-12 stroke-[1.2] text-[#648578]" />
            <div className="absolute -bottom-2 -right-1 flex size-16 items-center justify-center rounded-full border-4 border-[#e9f1ed] bg-[#1f2a2a] text-white">
              <Clock3 aria-hidden="true" className="size-7" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center p-8 text-[#1f2a2a] sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#648578]">Kami segera kembali</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Sedang Maintenance</h1>
          <p className="mt-4 leading-7 text-[#1f2a2a]/65">
            Website sedang menjalani pemeliharaan agar bisa kembali dengan pengalaman yang lebih baik. Silakan kunjungi lagi beberapa saat nanti.
          </p>
          <div className="mt-8 inline-flex w-fit items-center gap-2 rounded-full bg-[#e9f1ed] px-4 py-2 text-sm font-medium text-[#45675a]">
            <span className="size-2 animate-pulse rounded-full bg-[#648578]" />
            Sedang dalam perbaikan
          </div>
        </div>
      </section>
    </main>
  );
}
