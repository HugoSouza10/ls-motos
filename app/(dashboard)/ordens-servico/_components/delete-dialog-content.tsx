import { deleteMoto } from "@/app/_actions/client/delete-moto";
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/app/_components/ui/alert-dialog";
import { useAction } from "next-safe-action/hooks";
import { toast } from "sonner";

interface DeleteMotoDialogContentProps {
  motoId: string;
}

const DeleteMotoDialogContent = ({
  motoId,
}: DeleteMotoDialogContentProps) => {
  const { execute: executeDeleteMoto } = useAction(deleteMoto, {
    onSuccess: () => {
      toast.success("Moto excluída com sucesso.");
    },
    onError: ({ error }) => {
      toast.error(error.serverError ?? "Ocorreu um erro ao excluir a moto.");
    },
  });
  const handleContinueClick = () => executeDeleteMoto({ id: motoId });
  return (
    <AlertDialogContent>
      <AlertDialogHeader>
        <AlertDialogTitle>Você tem certeza?</AlertDialogTitle>
        <AlertDialogDescription>
          Você está prestes a excluir esta moto. Esta ação não pode ser
          desfeita. Deseja continuar?
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel>Cancelar</AlertDialogCancel>
        <AlertDialogAction onClick={handleContinueClick}>
          Continuar
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  );
};

export default DeleteMotoDialogContent;
