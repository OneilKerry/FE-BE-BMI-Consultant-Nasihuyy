/*
  Warnings:

  - You are about to drop the column `heightCm` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `note` on the `Profile` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `Profile` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Profile" DROP COLUMN "heightCm",
DROP COLUMN "note",
DROP COLUMN "updatedAt";
