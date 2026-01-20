/*
  Warnings:

  - You are about to drop the column `recommendationId` on the `BmiRecord` table. All the data in the column will be lost.
  - You are about to drop the column `source` on the `BmiRecord` table. All the data in the column will be lost.

*/
-- DropForeignKey
ALTER TABLE "BmiRecord" DROP CONSTRAINT "BmiRecord_recommendationId_fkey";

-- DropIndex
DROP INDEX "BmiRecord_categoryId_idx";

-- DropIndex
DROP INDEX "BmiRecord_recordedAt_idx";

-- DropIndex
DROP INDEX "BmiRecord_userId_idx";

-- AlterTable
ALTER TABLE "BmiRecord" DROP COLUMN "recommendationId",
DROP COLUMN "source",
ADD COLUMN     "recommendation" TEXT,
ALTER COLUMN "weightKg" SET DATA TYPE DECIMAL(65,30),
ALTER COLUMN "bmiValue" SET DATA TYPE DECIMAL(65,30);
