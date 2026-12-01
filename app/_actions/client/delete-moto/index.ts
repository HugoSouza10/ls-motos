"use server";

import { db } from "@/app/_lib/prisma";
import {deleteMotoSchema } from "./schema";
import { revalidatePath } from "next/cache";
import { actionClient } from "@/app/_lib/safe-action";

//Exclui moto que não possui ordens de serviço cadastradas
export const deleteMoto = actionClient
  .schema(deleteMotoSchema)
  .action(async ({ parsedInput: { id } }) => {
    const quantidadeOrdens = await db.ordemServico.count({
      where: {
        motoId: id,
      },
    });
    if (quantidadeOrdens > 0) {
      throw new Error(
        "Não é possível excluir uma moto que possui ordens de serviço cadastradas.",
      );
    }
    await db.moto.delete({
      where: {
        id,
      },
    });
    revalidatePath("/motos", "page");
  });
