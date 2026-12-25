"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import HeaderScroll from "@/app/_components/HeaderScrool/HeaderScrool";

interface dataType {
  username?: string;
  data: { role: string; name: string; photo?: string | null; linkedin?: string | null; github?: string | null };
}

const Hello = (data: dataType) => {
  const BlurText = dynamic(
    () => import("@/app/_components/BlurText/BlurText"),
    {
      ssr: false,
    }
  );

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
  };
  const initials = data.data.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  return (
    <section id="hello">
      <div className="relative flex min-h-[90vh] items-center justify-center px-5 pb-16 pt-28 sm:px-8 sm:py-24">
        <HeaderScroll username={data.username} name={data.data.name} linkedin={data.data.linkedin} github={data.data.github} />
        <div className="flex w-full max-w-6xl flex-col items-center gap-8 rounded-[2rem] bg-white p-7 text-center shadow-[0_18px_55px_rgba(27,46,43,0.07)] sm:p-12 md:flex-row md:gap-14 md:text-left">
          {data.data.photo ? (
            <Image
              src={data.data.photo}
              alt={data.data.name}
              width={200}
              height={200}
              className="h-64 w-56 rounded-[1.5rem] bg-[#e8edeb] object-cover md:h-96 md:w-72"
            />
          ) : (
            <div
              role="img"
              aria-label={`${data.data.name} profile photo placeholder`}
              className="flex h-64 w-56 shrink-0 items-center justify-center rounded-[1.5rem] bg-[#e8edeb] md:h-96 md:w-72"
            >
              <span className="flex h-32 w-32 items-center justify-center rounded-full border-4 border-white/70 bg-white/60 text-4xl font-semibold tracking-widest text-slate-500 dark:border-slate-600/70 dark:bg-slate-900/30 dark:text-slate-200 md:h-44 md:w-44 md:text-6xl">
                {initials || "?"}
              </span>
            </div>
          )}

          <div className="flex max-w-3xl flex-col items-center gap-5 md:items-start">
            <div className="mb-2 inline-flex rounded-full bg-[#e8edeb] px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0F3D3E]">Portofolio</div>
            <h1 className="rounded-xl py-2 font-light subpixel-antialiased text-[#1f2a2a]">
              <BlurText
                text={`Hello, I am ${data.data.name}${data.data.role ? `, ${data.data.role}` : ""}`}
                delay={150}
                className="text-center text-3xl font-bold leading-tight tracking-tight md:text-left md:text-5xl"
                animateBy="words"
                direction="top"
              />
            </h1>
            <motion.p
              variants={textVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: 4, duration: 1, ease: "easeOut" }}
              className="max-w-2xl text-base leading-7 text-[#697674] sm:text-lg">
              {data.data.role ? `Discover my work, experience, and approach as a ${data.data.role}.` : "Discover my work, experience, and approach."}
            </motion.p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hello;
