-- AlterTable
ALTER TABLE "subjects" ADD COLUMN     "cover_style" VARCHAR(40),
ADD COLUMN     "sort_order" INTEGER NOT NULL DEFAULT 0;

-- CreateIndex
CREATE INDEX "subjects_university_id_semester_sort_order_idx" ON "subjects"("university_id", "semester", "sort_order");
