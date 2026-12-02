"use client";

import { useState } from "react";
import { PlusIcon } from "lucide-react";
import { Button } from "@/app/_components/ui/button";
import { Dialog, DialogTrigger } from "@/app/_components/ui/dialog";
import UpsertOsDialogContent from "./upsert-os-dialog-content";


interface CreateOsButtonProps {
  clientes: {
    id: string;
    nome: string;
  }[];
}

const CreateOsButton = ({ clientes }: CreateOsButtonProps) => {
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
        onSuccess={() => setDialogIsOpen(false)}
      />
    </Dialog>
  );
};

export default CreateOsButton;
