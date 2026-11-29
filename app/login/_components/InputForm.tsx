"use client";

import ErrorMessage from "./ErrorMessage";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { signIn } from "next-auth/react";
import { useToast } from "@/hooks/use-toast";
import { Toast } from "../_components/Toast";
import { Button } from "@/components/ui/button";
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
import { Input } from "@/components/ui/input";

const FormSchema = z.object({
  username: z.string().min(2, {
    message: "Username must be at least 2 characters.",
  }),
  password: z.string().min(1, {
    message: "Password is required.",
  }),
});

export default function InputForm() {
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  useEffect(() => {
    if (callbackUrl) {
      showToast("Session expired. Please login again.", "error");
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
        showToast("Login failed: Invalid credentials", "error");
      }

      if (result?.url) {
        window.location.href = result.url;
      }
    } catch (error) {
      setLoading(false);
      console.error("Login failed:", error);
      showToast("An unexpected error occurred", "error");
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
        className="w-full space-y-6">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel className="font-medium text-[#344240]">Username atau email</FormLabel>
              <FormControl>
                <Input
                  placeholder="username atau email"
                  {...field}
                  autoComplete="false"
                  className="border-[#dfe5e2] bg-white placeholder:text-[#9aa5a2]"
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
              <FormLabel className="font-medium text-[#344240]">Password</FormLabel>
              <FormControl>
                <Input
                  type="password"
                  placeholder="ur passsword"
                  {...field}
                  autoComplete="false"
                  className="border-[#dfe5e2] bg-white placeholder:text-[#9aa5a2]"
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <ErrorMessage />
        <Button
          type="submit"
          data-sitekey="6LcXUmsrAAAAAJbBituIcTz_cnU2oAZvJV6z0TnH"
          data-callback="onSubmitCaptcha"
          data-action="submit"
          className="g-recaptcha w-full bg-[#0F3D3E] text-white hover:bg-[#185253] cursor-pointer">
          Login
        </Button>
      </form>
      {toast && <Toast message={toast.message} type={toast.type} />}
    </Form>
  );
}





