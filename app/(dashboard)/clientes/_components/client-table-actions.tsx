import { AlertDialog } from "@/app/_components/ui/alert-dialog";
import TableActionsMenu from "@/app/_components/table-actions-menu";
import { Dialog } from "@/app/_components/ui/dialog";
import { useMemo, useState } from "react";
import UpsertClientDialogContent from "./upsert-dialog-content";
import { ClientDto } from "@/app/_data-access/cliente/getClientes";
import DeleteClientDialogContent from "./delete-dialog-content";

interface ClientTableActionsProps {
  client: ClientDto;
}

const ClientTableActions = ({ client }: ClientTableActionsProps) => {
  const [editDialogOpen, setEditDialogIsOpen] = useState(false);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const clientDefaultValues = useMemo(
    () => ({
      id: client.id,
      nome: client.nome,
      telefone: client.telefone,
      cpf: client.cpf ?? "",
      rua: client.rua,
      bairro: client.bairro,
      numero: client.numero,
      cidade: client.cidade,
      complemento: client.complemento ?? "",
      observacao: client.observacao ?? "",
    }),
    [client],
  );

  return (
    <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
      <Dialog open={editDialogOpen} onOpenChange={setEditDialogIsOpen}>
        <TableActionsMenu
          onCopyId={() => void navigator.clipboard.writeText(client.id)}
          onEdit={() => setEditDialogIsOpen(true)}
          onDelete={() => setDeleteDialogOpen(true)}
        />
        <UpsertClientDialogContent
          defaultValues={clientDefaultValues}
          setDialogIsOpen={setEditDialogIsOpen}
        />
      </Dialog>
      <DeleteClientDialogContent clientId={client.id} />
    </AlertDialog>
  );
};

export default ClientTableActions;
