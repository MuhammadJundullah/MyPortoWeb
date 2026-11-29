"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    const form = new FormData(event.currentTarget);
    const response = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
    const result = await response.json();
    setLoading(false);
    if (!response.ok) { setError(result.message || "Pendaftaran gagal."); return; }
    router.push(`/login?registered=${encodeURIComponent(String(form.get("username")))}`);
  }

  return <main className="auth-register mx-auto flex min-h-screen w-full max-w-xl flex-col justify-center px-5 py-10">
    <section className="rounded-[2rem] bg-white p-7 shadow-[0_18px_55px_rgba(27,46,43,0.07)] sm:p-10">
     <Link
      href="/"
      className="group mb-6 flex items-center text-[#697674] transition-colors hover:text-[#0F3D3E]">
      <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
      <span className="ml-2 font-medium">Kembali</span>
    </Link>
    <p className="mb-3 inline-flex w-fit rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Akun baru</p>
    <h1 className="text-3xl font-bold tracking-tight text-[#1f2a2a]">Buat akun MyPorto</h1>
    <p className="mt-2 text-[#697674]">Buat portfolio pribadi dengan alamat username kamu.</p>
    <form onSubmit={submit} className="mt-8 space-y-4">
      {[{ name: "name", label: "Nama lengkap", type: "text" }, { name: "username", label: "Username (alamat portfolio)", type: "text" }, { name: "email", label: "Email", type: "email" }, { name: "password", label: "Password (min. 8 karakter)", type: "password" }].map(field => <label key={field.name} className="block text-sm font-medium text-[#344240]">{field.label}<input required minLength={field.name === "password" ? 8 : undefined} maxLength={field.name === "username" ? 30 : undefined} name={field.name} type={field.type} className="mt-2 w-full rounded-xl border border-[#dfe5e2] px-4 py-3 text-[#1f2a2a]" /></label>)}
      {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
      <button disabled={loading} className="w-full rounded-md bg-black px-4 py-3 font-semibold text-white disabled:opacity-50 cursor-pointer">{loading ? "Membuat akun…" : "Daftar"}</button>
    </form>
    <p className="mt-5 text-sm text-[#697674]">Sudah punya akun? <Link className="font-semibold text-[#0F3D3E] underline underline-offset-4" href="/login">Masuk</Link></p>
    </section>
  </main>;
}
