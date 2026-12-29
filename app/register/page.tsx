"use client";

import Loading from "@/app/_components/Loading";
import AuthLayout, { authButton, authInput } from "../_components/AuthLayout";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";

const fields = [
  { name: "name", label: "Nama lengkap", type: "text", autoComplete: "name" },
  { name: "username", label: "Username", type: "text", autoComplete: "username" },
  { name: "email", label: "Email", type: "email", autoComplete: "email" },
  { name: "password", label: "Kata sandi (minimal 8 karakter)", type: "password", autoComplete: "new-password" },
];

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setLoading(true);
    const form = new FormData(event.currentTarget);
    try {
      const response = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      const result = await response.json();
      if (!response.ok) { setError(result.message || "Pendaftaran gagal."); return; }
      router.push(`/login?registered=${encodeURIComponent(String(form.get("username")))}`);
    } catch {
      setError("Pendaftaran gagal. Periksa koneksi dan coba lagi.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AuthLayout mode="register">
      <form onSubmit={submit} className="space-y-5">
        {fields.map(({ label, ...field }) => (
          <label key={field.name} className="grid gap-2 text-sm font-medium">
            {label}
            <input
              {...field}
              required
              minLength={field.name === "password" ? 8 : undefined}
              maxLength={field.name === "username" ? 30 : undefined}
              className={authInput}
            />
          </label>
        ))}
        {error && <p role="alert" className="text-sm text-red-600">{error}</p>}
        <button type="submit" disabled={loading} className={authButton}>
          {loading ? <Loading variant="inline" label="Membuat akun" /> : <>Daftar <ArrowRight size={17} /></>}
        </button>
      </form>
    </AuthLayout>
  );
}
