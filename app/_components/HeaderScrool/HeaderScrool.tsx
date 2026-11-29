"use client";

import Link from "next/link";
import { FaLinkedin } from "react-icons/fa";
import { PiGithubLogoLight } from "react-icons/pi";
import { useEffect, useState } from "react";

const HeaderScroll = ({ name, linkedin, github }: { name: string; linkedin?: string | null; github?: string | null }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollThreshold = 50;
      if (window.scrollY > scrollThreshold) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <div
      className={`
        flex flex-row justify-between fixed top-4 left-1/2 -translate-x-1/2 text-lg font-bold w-[calc(100%-2rem)] max-w-6xl z-50 text-white rounded-full px-5 sm:px-8 items-center sm:py-4 py-3 transition-all duration-300
        ${
          scrolled
            ? "bg-[#0F3D3E]/95 shadow-lg shadow-[#0F3D3E]/10 backdrop-blur-xl"
            : "bg-[#0F3D3E] shadow-lg shadow-[#0F3D3E]/10"
        }
      `}>
      <a href="#hello">
        {" "}
        <p className="sm:tracking-[.30em]">{name}&apos;s Portfolio</p>
      </a>
      <div className="flex flex-row sm:space-x-10 space-x-4">
        {linkedin && <Link
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors">
          <FaLinkedin />
        </Link>}
        {github && <Link
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white transition-colors">
          <PiGithubLogoLight />
        </Link>}
      </div>
    </div>
  );
};

export default HeaderScroll;
