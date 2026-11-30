"use client";

import type { ClienteOption } from "@/app/_data-access/cliente/get-clientes-options";
import type { MotoDto } from "@/app/_data-access/moto/get-motos";
import { ColumnDef } from "@tanstack/react-table";
import MotoTableActions from "./moto-table-actions";

export const getMotoTableColumns = (
  clientes: ClienteOption[],
): ColumnDef<MotoDto>[] => [
  {
    accessorKey: "modelo",
    header: "Modelo",
  },
  {
    accessorKey: "placa",
    header: "Placa",
  },
  {
    accessorKey: "proprietario",
    header: "Proprietário",
  },
  {
    accessorKey: "cor",
    header: "Cor",
  },
  {
    accessorKey: "ano",
    header: "Ano",
    cell: ({ row }) => row.original.ano ?? "—",
  },
  {
    id: "actions",
    header: "Ações",
    cell: ({ row }) => (
      <MotoTableActions moto={row.original} clientes={clientes} />
    ),
  },
];
