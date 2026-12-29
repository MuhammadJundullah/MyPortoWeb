import Loading from "@/app/_components/Loading";
import React, { forwardRef } from "react";
import { Plus, RefreshCw, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import Link from "next/link";

interface HeaderProps {
  dynamicText: string;
  addLabel: string;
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
      addLabel,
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
      <header className="mb-8">
        <h1>{dynamicText}</h1>
        <div className="mt-7 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full sm:max-w-xs">
            <Search size={17} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#626262]" />
            <Input type="search" ref={ref} placeholder={`Cari ${dynamicText.toLowerCase()}…`}
              aria-label={`Cari ${dynamicText}`} className="pl-10 md:pr-24"
              value={searchKeyword} onChange={event => setSearchKeyword(event.target.value)} />
            <span aria-hidden className="pointer-events-none absolute right-3 top-1/2 hidden -translate-y-1/2 font-mono text-xs text-[#626262] md:block">Ctrl / ⌘ K</span>
          </div>
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <button type="button" onClick={handleRevalidate} disabled={isRefreshing || isRevalidating}
              className="flex items-center gap-2 py-2 text-sm text-[#626262] hover:text-black disabled:opacity-50">
              {isRevalidating ? <Loading variant="inline" label="Memperbarui" /> : <><RefreshCw size={15} /> Perbarui cache</>}
            </button>
            <Link href={newLink} className="admin-primary"><Plus size={16} />{addLabel}</Link>
          </div>
        </div>
      </header>
    );
  }
);

Header.displayName = "Header";

export default Header;
