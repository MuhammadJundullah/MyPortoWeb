import { cache } from "react";
import prisma from "@/lib/prisma";

export const getPublicUser = cache((username: string) =>
  prisma.users.findUnique({
    where: { username: username.toLowerCase() },
    select: { id: true, username: true, name: true, instagram: true, twitter: true },
  })
);
