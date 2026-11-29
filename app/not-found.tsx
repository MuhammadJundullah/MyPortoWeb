"use client";

import React from "react";
import BackButton from "./admin/_components/BackButton";

const Page = () => {
  return (
    <div className="mx-5 flex min-h-screen max-w-6xl flex-col justify-center sm:mx-auto">
      <div className="mx-auto w-full max-w-3xl rounded-[2rem] bg-white p-8 shadow-[0_18px_55px_rgba(27,46,43,0.07)] sm:p-12">
        <div className="items-center justify-between py-4 text-[#1f2a2a]">
          <p className="text-3xl font-bold tracking-tight sm:text-4xl">Page Not Found.</p>
          <div>
            <BackButton href="/#projects" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;
