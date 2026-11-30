import { createSafeActionClient } from "next-safe-action";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/_lib/auth";

export const actionClient = createSafeActionClient({
  handleServerError(error) {
    if (error instanceof Error) {
      return error.message;
    }

    return "Ocorreu um erro inesperado.";
  },
});

export const authenticatedActionClient = actionClient.use(async ({ next }) => {
  const session = await getServerSession(authOptions);

  if (!session?.user) {
    throw new Error("Usuário não autenticado.");
  }

  return next({ ctx: { session } });
});
