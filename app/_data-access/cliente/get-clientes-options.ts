import "server-only";
import { db } from "@/app/_lib/prisma";

export interface ClienteOption {
  id: string;
  nome: string;
}

export const getClientesOptions = async (): Promise<ClienteOption[]> => {
  return db.cliente.findMany({
    select: {
      id: true,
      nome: true,
    },
    orderBy: {
      nome: "asc",
    },
  });
};
