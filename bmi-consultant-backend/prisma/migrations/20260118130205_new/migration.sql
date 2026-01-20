/*
  Warnings:

  - You are about to alter the column `minBmi` on the `BmiCategory` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(5,2)`.
  - You are about to alter the column `maxBmi` on the `BmiCategory` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(5,2)`.
  - You are about to alter the column `weightKg` on the `BmiRecord` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(5,2)`.
  - You are about to alter the column `bmiValue` on the `BmiRecord` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `Decimal(5,2)`.
  - The `source` column on the `BmiRecord` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - A unique constraint covering the columns `[code]` on the table `BmiCategory` will be added. If there are existing duplicate values, this will fail.
  - Changed the type of `gender` on the `Profile` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- CreateEnum
CREATE TYPE "Gender" AS ENUM ('MALE', 'FEMALE');

-- CreateEnum
CREATE TYPE "BmiSource" AS ENUM ('MANUAL', 'SMART_SCALE', 'IMPORT');

-- AlterTable
ALTER TABLE "BmiCategory" ALTER COLUMN "minBmi" SET DATA TYPE DECIMAL(5,2),
ALTER COLUMN "maxBmi" SET DATA TYPE DECIMAL(5,2);

-- AlterTable
ALTER TABLE "BmiRecord" ALTER COLUMN "weightKg" SET DATA TYPE DECIMAL(5,2),
ALTER COLUMN "bmiValue" SET DATA TYPE DECIMAL(5,2),
DROP COLUMN "source",
ADD COLUMN     "source" "BmiSource";

-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "gender",
ADD COLUMN     "gender" "Gender" NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "BmiCategory_code_key" ON "BmiCategory"("code");

-- CreateIndex
CREATE INDEX "BmiRecord_userId_idx" ON "BmiRecord"("userId");

-- CreateIndex
CREATE INDEX "BmiRecord_recordedAt_idx" ON "BmiRecord"("recordedAt");

-- CreateIndex
CREATE INDEX "BmiRecord_categoryId_idx" ON "BmiRecord"("categoryId");
