"use client";

import type { OrdemServicoDto } from "@/app/_data-access/ordem-servico/get-ordens-servico";
import type { ColumnDef } from "@tanstack/react-table";
import OsTableActions from "./os-table-actions";

export const getOsTableColumns = (): ColumnDef<OrdemServicoDto>[] => [
  {
    accessorKey: "numero",
    header: "OS",
    cell: ({ row }) =>
    `#${String(row.original.numero).padStart(4, "0")}`,
  },
  {
    accessorKey: "cliente",
    header: "Cliente",
  },
  {
    accessorKey: "moto",
    header: "Moto",
  },
  {
    accessorKey: "placa",
    header: "Placa",
  },
  {
    accessorKey: "status",
    header: "Status",
  },
  {
    accessorKey: "dataAbertura",
    header: "Abertura",
    cell: ({ row }) =>
      new Date(row.original.dataAbertura).toLocaleDateString("pt-BR"),
  },
  {
    id: "actions",
    header: "Ações",
    cell: ({ row }) => <OsTableActions ordem={row.original} />,
  },
];