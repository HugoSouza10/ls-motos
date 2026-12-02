import { db } from "@/app/_lib/prisma";

export interface MotoOption {
  id: string;
  modelo: string;
  placa: string;
  clienteId: string;
}

export const getMotosOptions = async (): Promise<MotoOption[]> => {
  return db.moto.findMany({
    select: {
      id: true,
      modelo: true,
      placa: true,
      clienteId: true,
    },
    orderBy: {
      modelo: "asc",
    },
  });
};