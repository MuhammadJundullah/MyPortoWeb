"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const HeaderScroll = ({ initials, username }: { initials: string; username?: string }) => {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    const handleScroll = () => {
      const currentY = Math.max(0, window.scrollY);
      if (currentY > 80 && Math.abs(currentY - previousY) < 10) return;

      setHidden(currentY > 80 && currentY > previousY);
      previousY = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Navigasi portofolio"
      className={`
        fixed inset-x-0 top-0 z-50 bg-[#fafaf8]/95 px-[clamp(1.25rem,5vw,5rem)] backdrop-blur-md
        transition-[translate,opacity] duration-300 motion-reduce:transition-none
        has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 has-[:focus-visible]:pointer-events-auto
        ${hidden ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"}
      `}>
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-5 border-b border-[#e4e4e0] text-sm font-medium sm:h-20 sm:gap-9">
        <a href="#hello" aria-label="Kembali ke atas" className="mr-auto text-xl font-semibold tracking-[-0.06em] text-[#174c43]">
          {initials}.
        </a>
        <a href="#about">About</a>
        <a href="#work-experiences" className="hidden sm:block">Experience</a>
        <a href="#projects">Projects</a>
        {username && <Link href={`/${username}/blog`}>Blog ↗</Link>}
      </div>
    </nav>
  );
};

export default HeaderScroll;
