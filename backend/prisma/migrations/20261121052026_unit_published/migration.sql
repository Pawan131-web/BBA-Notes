-- AlterTable
ALTER TABLE "units" ADD COLUMN     "is_published" BOOLEAN NOT NULL DEFAULT false;

-- Set is_published = true for all existing units so current content stays visible
UPDATE "units" SET "is_published" = true;

-- CreateIndex
CREATE INDEX "units_subject_id_is_published_unit_number_idx" ON "units"("subject_id", "is_published", "unit_number");

