-- AlterTable
ALTER TABLE "User" ADD COLUMN     "email_verified" BOOLEAN NOT NULL DEFAULT false;


-- Contas que já existiam antes da verificação contam como verificadas
UPDATE "User" SET "email_verified" = true;