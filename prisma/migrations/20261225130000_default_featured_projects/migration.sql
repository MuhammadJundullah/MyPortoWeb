BEGIN;

ALTER TABLE "Projects" ALTER COLUMN "featured" SET DEFAULT true;

-- Preserve potential manual opt-outs since the Featured toggle became available.
UPDATE "Projects"
SET "featured" = true
WHERE "featured" = false
  AND (
    "updated_at" IS NULL OR "updated_at" = "created_at" OR
    "updated_at" <= (
      SELECT MAX("finished_at") AT TIME ZONE 'UTC'
      FROM "_prisma_migrations"
      WHERE "migration_name" = '20261225120000_featured_projects'
    )
  );

COMMIT;
