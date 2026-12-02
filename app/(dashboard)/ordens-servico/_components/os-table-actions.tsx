"use client";

import TableActionsMenu from "@/app/_components/table-actions-menu";
import type { OrdemServicoDto } from "@/app/_data-access/ordem-servico/get-ordens-servico";

interface Props {
  ordem: OrdemServicoDto;
}

const OsTableActions = ({ ordem }: Props) => {
  return (
    <TableActionsMenu
      onCopyId={() => void navigator.clipboard.writeText(ordem.id)}
    />
  );
};

export default OsTableActions;