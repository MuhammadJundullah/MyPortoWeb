import { editorialPage } from "@/app/_sections/PortfolioLayout";
import styles from "./dashboard.module.css";
import NavMenu from "./_components/NavMenu";
import { headers } from "next/headers";
import { getToken } from "next-auth/jwt";
import { NextRequest } from "next/server";
import prisma from "@/lib/prisma";
import Footer from "@/app/_sections/Footer";
import { getPortfolioLastUpdated } from "@/lib/portfolio-last-updated";

export default async function Layout({ children }: { children: React.ReactNode }) {
  const requestHeaders = await headers();
  const token = await getToken({
    req: new NextRequest("http://localhost/admin", { headers: requestHeaders }),
    secret: process.env.NEXTAUTH_SECRET,
  });
  const parsedOwnerId = Number(token?.id);
  const ownerId = Number.isInteger(parsedOwnerId) && parsedOwnerId > 0 ? parsedOwnerId : null;
  const [profile, lastUpdated] = await Promise.all([
    ownerId ? prisma.users.findUnique({ where: { id: ownerId }, select: { name: true, username: true } }) : null,
    ownerId ? getPortfolioLastUpdated(ownerId) : null,
  ]);

  return (
    <main className={`${editorialPage} ${styles.dashboard}`}>
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col">
        <NavMenu username={profile?.username || (typeof token?.username === "string" ? token.username : undefined)} />
        <div className={styles.content}>{children}</div>
        <div className="border-t border-[#e4e4e0] py-6">
          <Footer name={profile?.name || "Sayid"} lastUpdated={lastUpdated} showLinks={false} />
        </div>
      </div>
    </main>
  );
}
