"use client";

import { DataTable } from "@/app/_components/ui/data-table";
import type { ClienteOption } from "@/app/_data-access/cliente/get-clientes-options";
import type { MotoDto } from "@/app/_data-access/moto/get-motos";
import { useMemo } from "react";
import { getMotoTableColumns } from "./table-columns";

interface MotosTableProps {
  motos: MotoDto[];
  clientes: ClienteOption[];
}

const MotosTable = ({ motos, clientes }: MotosTableProps) => {
  const columns = useMemo(() => getMotoTableColumns(clientes), [clientes]);

  return <DataTable columns={columns} data={motos} />;
};

export default MotosTable;
