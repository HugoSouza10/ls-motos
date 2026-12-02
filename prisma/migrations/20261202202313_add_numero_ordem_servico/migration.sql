/*
  Warnings:

  - A unique constraint covering the columns `[numero]` on the table `OrdemServico` will be added. If there are existing duplicate values, this will fail.

*/
-- AlterTable
ALTER TABLE "OrdemServico" ADD COLUMN     "numero" SERIAL NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "OrdemServico_numero_key" ON "OrdemServico"("numero");
