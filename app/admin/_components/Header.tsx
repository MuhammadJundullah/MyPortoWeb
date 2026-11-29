import React, { forwardRef } from "react";
import { VscRefresh } from "react-icons/vsc";
import { FilePlus, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface HeaderProps {
  dynamicText: string;
  searchKeyword: string;
  setSearchKeyword: (keyword: string) => void;
  isRevalidating: boolean;
  isRefreshing: boolean;
  handleRevalidate: () => void;
  newLink: string;
}

const Header = forwardRef<HTMLInputElement, HeaderProps>(
  (
    {
      dynamicText,
      searchKeyword,
      setSearchKeyword,
      isRevalidating,
      isRefreshing,
      handleRevalidate,
      newLink,
    },
    ref
  ) => {
    return (
      <div>
        <div className="sm:my-10">
          <h1 className="text-3xl font-bold tracking-tight text-[#1f2a2a]">
            Manage {dynamicText}
          </h1>
          <p className="mt-2 text-[#697674]">
            Kelola {dynamicText.toLowerCase()} kamu dengan rapi dan profesional
            dengan mengarsipkan {dynamicText.toLowerCase()} yang tidak relevan.
          </p>
        </div>
        <div className="sm:flex gap-3 items-center mb-10">
          <div className="flex items-center gap-2 my-10 sm:my-0">
            <Search className="text-[#697674]" />
            <Input
              type="text"
              ref={ref}
              placeholder={`⌘ + K / Ctrl + K to Search`}
              className="min-w-3xs border-[#dfe5e2] bg-white placeholder:text-[#9aa5a2] placeholder:font-medium"
              aria-label="search"
              value={searchKeyword}
              onChange={(e) => setSearchKeyword(e.target.value)}
            />
          </div>
          <div className="border-b border-gray-300 lg:w-7xl sm:block md:block lg:block hidden" />
          <div className="flex items-center gap-2 rounded-full border border-[#e7ece9] bg-white p-2 shadow-sm">
            <Link
              href={newLink}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#344240] transition-colors hover:bg-[#e8edeb] hover:text-[#0F3D3E]">
              <FilePlus />
              <span className="w-19">{dynamicText === "Tools & Technologies" ? "New Tool" : `New ${dynamicText.slice(0, -1)}`}</span>
            </Link>
            <button
              onClick={handleRevalidate}
              disabled={isRefreshing}
              className="flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold text-[#344240] transition-colors hover:bg-[#e8edeb] hover:text-[#0F3D3E] disabled:cursor-not-allowed disabled:opacity-50">
              <VscRefresh
                className={`w-5 h-5 ${isRevalidating ? "animate-spin" : ""}`}
              />
              <span>{isRevalidating ? "Revalidating..." : "Revalidate"}</span>
            </button>
          </div>
        </div>
      </div>
    );
  }
);

Header.displayName = "Header";

export default Header;
