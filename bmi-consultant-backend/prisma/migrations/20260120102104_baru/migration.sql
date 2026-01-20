/*
  Warnings:

  - You are about to drop the column `code` on the `BmiCategory` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `BmiCategory` table. All the data in the column will be lost.
  - You are about to drop the column `description` on the `BmiCategory` table. All the data in the column will be lost.
  - You are about to alter the column `minBmi` on the `BmiCategory` table. The data in that column could be lost. The data in that column will be cast from `Decimal(5,2)` to `DoublePrecision`.
  - You are about to alter the column `maxBmi` on the `BmiCategory` table. The data in that column could be lost. The data in that column will be cast from `Decimal(5,2)` to `DoublePrecision`.
  - You are about to drop the column `recommendation` on the `BmiRecord` table. All the data in the column will be lost.
  - You are about to alter the column `weightKg` on the `BmiRecord` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to alter the column `bmiValue` on the `BmiRecord` table. The data in that column could be lost. The data in that column will be cast from `Decimal(65,30)` to `DoublePrecision`.
  - You are about to drop the column `createdAt` on the `User` table. All the data in the column will be lost.
  - You are about to drop the column `username` on the `User` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "BmiCategory_code_key";

-- AlterTable
ALTER TABLE "BmiCategory" DROP COLUMN "code",
DROP COLUMN "createdAt",
DROP COLUMN "description",
ALTER COLUMN "minBmi" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "maxBmi" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "BmiRecord" DROP COLUMN "recommendation",
ADD COLUMN     "recommendationId" INTEGER,
ALTER COLUMN "weightKg" SET DATA TYPE DOUBLE PRECISION,
ALTER COLUMN "bmiValue" SET DATA TYPE DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "createdAt",
DROP COLUMN "username";

-- AddForeignKey
ALTER TABLE "BmiRecord" ADD CONSTRAINT "BmiRecord_recommendationId_fkey" FOREIGN KEY ("recommendationId") REFERENCES "Recommendation"("id") ON DELETE SET NULL ON UPDATE CASCADE;
