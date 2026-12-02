import { db } from "@/app/_lib/prisma";
import type { OrdemServico } from "@prisma/client";

export interface OrdemServicoDto
  extends Pick<OrdemServico, "id" | "numero" | "motoId" | "status" | "dataAbertura"> {
  cliente: string;
  moto: string;
  placa: string;
}

export const getOrdensServico = async (): Promise<OrdemServicoDto[]> => {
  const ordens = await db.ordemServico.findMany({
    include: {
      moto: {
        include: {
          cliente: true,
        },
      },
    },
  });

  return ordens.map((ordem) => ({
    id: ordem.id,
    numero: ordem.numero,
    motoId: ordem.motoId,
    status: ordem.status,
    dataAbertura: ordem.dataAbertura,
    cliente: ordem.moto.cliente.nome,
    moto: ordem.moto.modelo,
    placa: ordem.moto.placa,
  }));
};
