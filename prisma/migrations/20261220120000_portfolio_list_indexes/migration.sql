CREATE INDEX "Projects_owner_id_status_judul_id_idx" ON "Projects" ("owner_id", "status" DESC, "judul", "id");
DROP INDEX "Projects_owner_id_idx";

CREATE INDEX "Certificates_owner_id_status_id_idx" ON "Certificates" ("owner_id", "status" DESC, "id" DESC);
DROP INDEX "Certificates_owner_id_idx";

CREATE INDEX "Educations_owner_id_id_idx" ON "Educations" ("owner_id", "id");
DROP INDEX "Educations_owner_id_idx";

CREATE INDEX "Experiences_owner_id_id_idx" ON "Experiences" ("owner_id", "id");
DROP INDEX "Experiences_owner_id_idx";

CREATE INDEX "TechStack_owner_id_name_idx" ON "TechStack" ("owner_id", "name");
DROP INDEX "TechStack_owner_id_idx";
