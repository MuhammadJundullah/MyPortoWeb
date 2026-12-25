BEGIN;

ALTER TABLE "Projects" ALTER COLUMN "featured" SET DEFAULT false;

-- One-time selection for projects present when this migration runs.
UPDATE "Projects" SET "featured" = true WHERE "featured" = false;

COMMIT;
