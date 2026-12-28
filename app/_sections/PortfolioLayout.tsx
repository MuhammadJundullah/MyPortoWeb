import { Geist, Geist_Mono } from "next/font/google";
import type { ReactNode } from "react";
import styles from "./PortfolioLayout.module.css";

const sans = Geist({ subsets: ["latin"] });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--portfolio-mono" });

export const editorialPage = `${styles.page} ${sans.className} ${mono.variable}`;

export function PortfolioLayout({ children }: { children: ReactNode }) {
  return (
    <div className={editorialPage}>
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 sm:gap-28 lg:gap-36">
        {children}
      </div>
    </div>
  );
}
