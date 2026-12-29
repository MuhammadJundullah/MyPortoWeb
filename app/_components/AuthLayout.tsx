import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { editorialPage } from "../_sections/PortfolioLayout";

export const authInput = "block h-12 w-full rounded-md border border-[#c9ccc7] bg-white px-3 text-base font-normal outline-none transition-shadow focus:border-[#174c43] focus:ring-2 focus:ring-[#174c43]/15 aria-invalid:border-red-600";
export const authButton = "flex min-h-12 w-full cursor-pointer items-center justify-center gap-3 rounded-md bg-[#174c43] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#103830] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#174c43] disabled:cursor-wait disabled:opacity-60";

type Props = { mode: "login" | "register"; children: ReactNode };

export default function AuthLayout({ mode, children }: Props) {
  const login = mode === "login";
  return (
    <div className={editorialPage}>
      <div className="mx-auto max-w-6xl min-h-screen">
        <header className="flex min-h-20 items-center justify-between gap-3 border-b border-[#e4e4e0] py-5">
          <Link href="/" className="text-xl font-semibold tracking-[-0.05em]">MyPorto</Link>
          <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium text-[#174c43]">
            <ArrowLeft size={16} /> Beranda
          </Link>
        </header>
        <main className="mx-auto max-w-md py-12 sm:py-16">
          <h1 className="text-4xl font-medium tracking-[-0.05em] sm:text-5xl">
            {login ? "Masuk ke akun" : "Buat akun"}
          </h1>
          <p className="mb-8 mt-4 leading-relaxed text-[#626262]">
            {login ? "Masuk untuk mengelola portofolio dan blogmu." : "Username kamu akan menjadi alamat portofoliomu."}
          </p>
          {children}
          <p className="mt-8 border-t border-[#e4e4e0] pt-6 text-sm text-[#626262]">
            {login ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
            <Link className="inline-flex items-center gap-1 font-medium text-[#174c43] hover:underline" href={login ? "/register" : "/login"}>
              {login ? "Daftar gratis" : "Masuk"} <ArrowUpRight size={15} />
            </Link>
          </p>
        </main>
      </div>
    </div>
  );
}
