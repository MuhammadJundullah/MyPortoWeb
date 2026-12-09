"use client";

import React from "react";
import { Compass, SearchX, Sparkles } from "lucide-react";
import BackButton from "./admin/_components/BackButton";

const Page = () => {
  return (
    <div className="mx-5 flex min-h-screen max-w-6xl flex-col justify-center sm:mx-auto">
      <div className="mx-auto grid w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#1f2a2a]/10 bg-white shadow-[0_18px_55px_rgba(27,46,43,0.09)] sm:grid-cols-2">
        <div className="relative flex min-h-72 items-center justify-center overflow-hidden bg-[#e9f1ed] p-10">
          <div aria-hidden="true" className="absolute -left-10 -top-12 size-44 rounded-full border border-[#1f2a2a]/10" />
          <div aria-hidden="true" className="absolute -bottom-20 -right-10 size-56 rounded-full border border-[#1f2a2a]/10" />
          <Sparkles aria-hidden="true" className="absolute right-10 top-10 size-6 text-[#648578]" />
          <div className="relative flex size-48 items-center justify-center rounded-full border border-[#1f2a2a]/10 bg-white/70 shadow-[0_15px_40px_rgba(27,46,43,0.08)]">
            <Compass aria-hidden="true" className="size-28 stroke-[1.1] text-[#648578]" />
            <div className="absolute -bottom-2 -right-1 flex size-16 items-center justify-center rounded-full border-4 border-[#e9f1ed] bg-[#1f2a2a] text-white">
              <SearchX aria-hidden="true" className="size-8" />
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center p-8 text-[#1f2a2a] sm:p-12">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-[#648578]">Error 404</p>
          <h1 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">Page Not Found</h1>
          <p className="mt-4 leading-7 text-[#1f2a2a]/65">
            Halaman yang kamu cari mungkin sudah dipindahkan atau tidak tersedia.
          </p>
          <div className="mt-8">
            <BackButton href="/#projects" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
