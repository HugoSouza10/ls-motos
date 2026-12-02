"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogTrigger } from "@/app/_components/ui/dialog";
import UpsertOsDialogContent from "./upsert-os-dialog-content";
import { ClienteOption } from "@/app/_data-access/cliente/get-clientes-options";
import { MotoOption } from "@/app/_data-access/ordem-servico/get-motos-options";


interface CreateOsButtonProps {
  clientes: ClienteOption[];
  motos: MotoOption[];
}

const CreateOsButton = ({ clientes, motos }: CreateOsButtonProps) => {
  const [dialogIsOpen, setDialogIsOpen] = useState(false);

  return (
    <Dialog open={dialogIsOpen} onOpenChange={setDialogIsOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <PlusIcon size={20} />
          Abrir O.S
        </Button>
      </DialogTrigger>
      <UpsertOsDialogContent
        clientes={clientes}
        motos={motos}
        onSuccess={() => setDialogIsOpen(false)}
      />
    </Dialog>
  );
};

export default CreateOsButton;
