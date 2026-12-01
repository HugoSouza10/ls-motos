"use client";

import TableActionsMenu from "@/app/_components/table-actions-menu";
import { Dialog } from "@/app/_components/ui/dialog";
import type { ClienteOption } from "@/app/_data-access/cliente/get-clientes-options";
import type { MotoDto } from "@/app/_data-access/moto/get-motos";
import { useMemo, useState } from "react";
import UpsertMotoDialogContent from "./upsert-moto-dialog-content";
import { AlertDialog } from "@/app/_components/ui/alert-dialog";
import DeleteMotoDialogContent from "./delete-dialog-content";

interface Props {
  moto: MotoDto;
  clientes: ClienteOption[];
}

const MotoTableActions = ({ moto, clientes }: Props) => {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const motoDefaultValues = useMemo(
    () => ({
      id: moto.id,
      modelo: moto.modelo,
      placa: moto.placa,
      clienteId: moto.clienteId,
      chassi: moto.chassi,
      cor: moto.cor,
      ano: moto.ano?.toString() ?? "",
      cilindrada: moto.cilindrada?.toString() ?? "",
    }),
    [moto],
  );
  return (
    <>
      <TableActionsMenu
        onCopyId={() => void navigator.clipboard.writeText(moto.id)}
        onEdit={() => setEditDialogOpen(true)}
        onDelete={() => setDeleteDialogOpen(true)}
      />

      <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
        <UpsertMotoDialogContent
          clientes={clientes}
          defaultValues={motoDefaultValues}
          onSuccess={() => setEditDialogOpen(false)}
        />
      </Dialog>

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <DeleteMotoDialogContent motoId={moto.id} />
      </AlertDialog>
    </>
  );
};

export default MotoTableActions;
