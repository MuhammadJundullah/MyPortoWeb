CREATE TABLE "BlogPost" (
  "id" TEXT PRIMARY KEY,
  "owner_id" INTEGER NOT NULL REFERENCES "Users"("id") ON DELETE CASCADE ON UPDATE CASCADE,
  "title" TEXT NOT NULL,
  "category" TEXT,
  "summary" TEXT,
  "content" TEXT NOT NULL,
  "photo" TEXT,
  "published_at" TIMESTAMP(3),
  "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
  "updated_at" TIMESTAMP(3) NOT NULL
);

CREATE INDEX "BlogPost_owner_id_published_at_idx" ON "BlogPost"("owner_id", "published_at" DESC);
