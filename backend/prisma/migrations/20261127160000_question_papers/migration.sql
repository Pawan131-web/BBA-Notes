-- CreateEnum
CREATE TYPE "PaperCategory" AS ENUM ('past', 'model');

-- CreateTable
CREATE TABLE "papers" (
    "id" SERIAL NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL,
    "subject_id" INTEGER NOT NULL,
    "category" "PaperCategory" NOT NULL,
    "label" VARCHAR(60) NOT NULL,
    "year" INTEGER,
    "thumb_path" VARCHAR(200),
    "is_published" BOOLEAN NOT NULL DEFAULT false,

    CONSTRAINT "papers_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "paper_pages" (
    "id" SERIAL NOT NULL,
    "paper_id" INTEGER NOT NULL,
    "page_number" INTEGER NOT NULL,
    "path" VARCHAR(200) NOT NULL,
    "width" INTEGER NOT NULL,
    "height" INTEGER NOT NULL,
    "bytes" INTEGER NOT NULL,

    CONSTRAINT "paper_pages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "papers_subject_id_category_is_published_idx" ON "papers"("subject_id", "category", "is_published");

-- CreateIndex
CREATE UNIQUE INDEX "papers_subject_id_category_label_key" ON "papers"("subject_id", "category", "label");

-- CreateIndex
CREATE UNIQUE INDEX "paper_pages_paper_id_page_number_key" ON "paper_pages"("paper_id", "page_number");

-- AddForeignKey
ALTER TABLE "papers" ADD CONSTRAINT "papers_subject_id_fkey" FOREIGN KEY ("subject_id") REFERENCES "subjects"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "paper_pages" ADD CONSTRAINT "paper_pages_paper_id_fkey" FOREIGN KEY ("paper_id") REFERENCES "papers"("id") ON DELETE CASCADE ON UPDATE CASCADE;
