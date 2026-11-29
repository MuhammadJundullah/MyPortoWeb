import React from 'react'
import Link from "next/link";
import { Suspense } from "react";
import Loading from '../_components/Loading';
import InputForm from './_components/InputForm';
import { FaArrowLeft } from "react-icons/fa";

const loginPage = () => {
  return (
    <Suspense fallback={<Loading />}>
      <div className="flex min-h-screen w-full items-center justify-center px-5 py-10">
      <div className="mx-auto flex w-full max-w-lg flex-col items-center justify-center rounded-[2rem] bg-white p-7 shadow-[0_18px_55px_rgba(27,46,43,0.07)] sm:p-10">
        <div className="flex w-full flex-col gap-2 py-3">
         <Link
            href="/"
            className="group mb-6 flex items-center text-[#697674] transition-colors hover:text-[#0F3D3E]">
            <FaArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span className="ml-2 font-medium">Kembali</span>
          </Link>
          <div className="mb-3 inline-flex w-fit rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Akun</div>
          <h1 className="text-2xl font-bold tracking-tight text-[#1f2a2a] sm:text-3xl">
            <span className="text-[#0F3D3E]">
              MyPorto
            </span>
            <span> Masuk ke akun.</span>
          </h1>
        </div>
        <InputForm />
        <p className="mt-5 text-sm text-[#697674]">Belum punya akun? <Link className="font-semibold text-[#0F3D3E] underline underline-offset-4" href="/register">Daftar gratis</Link></p>
      </div>
      </div>
    </Suspense>
  );
}

export default loginPage
