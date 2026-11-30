"use server";

import { db } from "@/app/_lib/prisma";
import { upsertMotoSchema } from "./schema";
import { authenticatedActionClient } from "@/app/_lib/safe-action";
import { revalidatePath } from "next/cache";

export const upsertMoto = authenticatedActionClient
  .schema(upsertMotoSchema)
  .action(async ({ parsedInput }) => {
    const { id, clienteId, modelo, placa, chassi, cor, ano, cilindrada } =
      parsedInput;

    await db.moto.upsert({
      where: { id: id ?? "" },
      update: {
        clienteId,
        modelo,
        placa,
        chassi,
        cor,
        ano,
        cilindrada,
      },
      create: {
        clienteId,
        modelo,
        placa,
        chassi,
        cor,
        ano,
        cilindrada,
      },
    });

    revalidatePath("/motos");
  });
