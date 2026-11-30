"use client";

import { Button } from "@/app/_components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/app/_components/ui/dropdown-menu";
import {
  ClipboardCopyIcon,
  EditIcon,
  MoreHorizontalIcon,
  TrashIcon,
} from "lucide-react";

interface TableActionsMenuProps {
  onCopyId: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

const TableActionsMenu = ({
  onCopyId,
  onEdit,
  onDelete,
}: TableActionsMenuProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" aria-label="Abrir menu de ações">
          <MoreHorizontalIcon size={16} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Ações</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem className="gap-1.5" onClick={onCopyId}>
          <ClipboardCopyIcon size={16} />
          Copiar ID
        </DropdownMenuItem>
        {onEdit && (
          <DropdownMenuItem className="gap-1.5" onClick={onEdit}>
            <EditIcon size={16} />
            Editar
          </DropdownMenuItem>
        )}
        {onDelete && (
          <DropdownMenuItem className="gap-1.5" onClick={onDelete}>
            <TrashIcon size={16} />
            Deletar
          </DropdownMenuItem>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default TableActionsMenu;
