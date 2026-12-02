"use server";

import { db } from "@/app/_lib/prisma";
import { upsertMotoSchema } from "./schema";
import { authenticatedActionClient } from "@/app/_lib/safe-action";
import { revalidatePath } from "next/cache";
import { Prisma } from "@prisma/client";

export const upsertMoto = authenticatedActionClient
  .schema(upsertMotoSchema)
  .action(async ({ parsedInput }) => {
    const { id, clienteId, modelo, placa, chassi, cor, ano, cilindrada } =
      parsedInput;

    try {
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
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === "P2002"
      ) {
        const campos = error.meta?.target;

        if (Array.isArray(campos)) {
          if (campos.includes("placa")) {
            throw new Error("Já existe uma moto cadastrada com esta placa.");
          }

          if (campos.includes("chassi")) {
            throw new Error("Já existe uma moto cadastrada com este chassi.");
          }
        }

        throw new Error("Já existe uma moto com esses dados cadastrados.");
      }

      throw error;
    }

    revalidatePath("/motos");
  });
