"use client";

import { DataTable } from "@/app/_components/ui/data-table";
import type { ClienteOption } from "@/app/_data-access/cliente/get-clientes-options";
import { useMemo } from "react";
import { getOsTableColumns } from "./table-columns";
import { OrdemServicoDto } from "@/app/_data-access/ordem-servico/get-ordens-servico";

interface OsTableProps {
  ordens: OrdemServicoDto[];
}

// chama a tabela de ordens de serviço, passando as motos e clientes como props
const OsTable = ({ ordens }: OsTableProps) => {
  const columns = useMemo(() => getOsTableColumns(), []);

  return <DataTable columns={columns} data={ordens} />;
};

export default OsTable;
