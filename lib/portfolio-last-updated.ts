import { cache } from "react";
import { Prisma } from "@prisma/client";
import prisma from "@/lib/prisma";

export const getPortfolioLastUpdated = cache(async function(ownerId: number | null): Promise<Date | null> {
  const matchOwner = ownerId === null ? Prisma.sql`IS NULL` : Prisma.sql`= ${ownerId}`;
  const [result] = await prisma.$queryRaw<Array<{ lastUpdated: Date | null }>>`
    SELECT MAX(timestamp_value) AS "lastUpdated"
    FROM (
      SELECT GREATEST("created_at", "updated_at") AS timestamp_value FROM "Users" WHERE "id" = ${ownerId}
      UNION ALL
      SELECT GREATEST("created_at", "updated_at") FROM "About" WHERE "owner_id" ${matchOwner}
      UNION ALL
      SELECT GREATEST("created_at", "updated_at") FROM "Projects" WHERE "owner_id" ${matchOwner}
      UNION ALL
      SELECT GREATEST("created_at", "updated_at") FROM "Certificates" WHERE "owner_id" ${matchOwner}
      UNION ALL
      SELECT GREATEST("created_at", "updated_at") FROM "Experiences" WHERE "owner_id" ${matchOwner}
      UNION ALL
      SELECT GREATEST(jd."created_at", jd."updated_at")
      FROM "Jobdesk" jd
      INNER JOIN "Experiences" e ON e."id" = jd."experiences_id"
      WHERE e."owner_id" ${matchOwner}
      UNION ALL
      SELECT GREATEST("created_at", "updated_at") FROM "TechStack" WHERE "owner_id" ${matchOwner}
    ) AS timestamps
  `;

  return result?.lastUpdated ?? null;
});
