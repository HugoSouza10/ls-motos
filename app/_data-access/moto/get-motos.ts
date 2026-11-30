import "server-only";

import { db } from "@/app/_lib/prisma";
import type { Moto } from "@prisma/client";

export interface MotoDto
  extends Pick<
    Moto,
    | "id"
    | "clienteId"
    | "modelo"
    | "placa"
    | "chassi"
    | "cor"
    | "ano"
    | "cilindrada"
  > {
  proprietario: string;
}

export const getMotos = async (): Promise<MotoDto[]> => {
  const motos = await db.moto.findMany({
    include: {
      cliente: {
        select: {
          nome: true,
        },
      },
    },
  });

  return motos.map((moto) => ({
    id: moto.id,
    clienteId: moto.clienteId,
    modelo: moto.modelo,
    placa: moto.placa,
    chassi: moto.chassi,
    proprietario: moto.cliente.nome,
    cor: moto.cor,
    ano: moto.ano,
    cilindrada: moto.cilindrada,
  }));
};
