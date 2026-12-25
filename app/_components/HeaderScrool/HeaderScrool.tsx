"use client";

import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { PiGithubLogoLight } from "react-icons/pi";
import { useEffect, useState } from "react";

const HeaderScroll = ({ name, username, linkedin, github }: { name: string; username?: string; linkedin?: string | null; github?: string | null }) => {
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
        fixed top-4 left-1/2 z-50 flex w-[calc(100%_-_2rem)] max-w-6xl -translate-x-1/2 items-center justify-between gap-3
        rounded-full border border-white/15 bg-[#0F3D3E]/90 py-2 pr-2 pl-5 text-white shadow-lg shadow-[#0F3D3E]/15 backdrop-blur-xl sm:pl-7 sm:pr-4
        transition-[translate,opacity] duration-300 ease-out motion-reduce:transition-none
        has-[:focus-visible]:translate-y-0 has-[:focus-visible]:opacity-100 has-[:focus-visible]:pointer-events-auto
        ${hidden ? "pointer-events-none -translate-y-[calc(100%+2rem)] opacity-0" : "translate-y-0 opacity-100"}
      `}>
      <a href="#hello" className="truncate text-sm font-semibold tracking-wide sm:text-lg">
        {name}&apos;s Portfolio
      </a>
      {username && <Link href={`/${username}/blog`} className="ml-auto shrink-0 rounded-full bg-white/15 px-4 py-2 text-sm font-semibold transition hover:bg-white/25">Blog</Link>}
      <div className="flex shrink-0 gap-1 text-xl [&>a]:grid [&>a]:size-10 [&>a]:place-items-center [&>a]:rounded-full [&>a:hover]:bg-white/15">
        {linkedin && <Link
          href={linkedin}
          aria-label="LinkedIn"
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors">
          <FaLinkedin />
        </Link>}
        {github && <Link
          href={github}
          aria-label="GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className="text-white transition-colors">
          <PiGithubLogoLight />
        </Link>}
      </div>
    </nav>
  );
};

export default HeaderScroll;
