"use client";

import ErrorMessage from "./ErrorMessage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "../_components/Toast";
import { authButton, authInput } from "@/app/_components/AuthLayout";
import { useState, useEffect } from "react";
import Loading from "@/app/_components/Loading";
import { useSearchParams } from "next/navigation";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ArrowRight } from "lucide-react";

const FormSchema = z.object({
  username: z.string().min(2, {
    message: "Username minimal 2 karakter.",
  }),
  password: z.string().min(1, {
    message: "Masukkan kata sandi.",
  }),
});

export default function InputForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  useEffect(() => {
    if (callbackUrl) {
      showToast("Sesi berakhir. Silakan masuk kembali.", "error");
    }
  }, [callbackUrl]);

  const [isLoading, setLoading] = useState(false);
  const { toast, showToast } = useToast();

  const form = useForm<z.infer<typeof FormSchema>>({
    resolver: zodResolver(FormSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  async function onSubmit(data: z.infer<typeof FormSchema>) {
    try {
      setLoading(true);
      const result = await signIn("credentials", {
        redirect: false,
        username: data.username,
        password: data.password,
        callbackUrl: `/admin/projects`,
      });

      if (result?.error) {
        setLoading(false);
        showToast("Username, email, atau kata sandi salah.", "error");
      }

      if (result?.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      setLoading(false);
      console.error("Login failed:", error);
      showToast("Terjadi kesalahan. Silakan coba lagi.", "error");
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center w-full">
        <Loading />
      </div>
    );
  }

  return (
    <Form {...form}>
      <form
        id="login-form"
        onSubmit={form.handleSubmit(onSubmit)}
        className="w-full space-y-5">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Username atau email</FormLabel>
              <FormControl>
                <input
                  {...field}
                  autoComplete="username"
                  className={authInput}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="text-sm font-medium">Kata sandi</FormLabel>
              <FormControl>
                <input
                  type="password"
                  {...field}
                  autoComplete="current-password"
                  className={authInput}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <ErrorMessage />
        <button
          type="submit"
          data-sitekey="6LcXUmsrAAAAAJbBituIcTz_cnU2oAZvJV6z0TnH"
          data-callback="onSubmitCaptcha"
          data-action="submit"
          className={`g-recaptcha ${authButton}`}>
          Masuk <ArrowRight size={17} />
        </button>
      </form>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </Form>
  );
}
