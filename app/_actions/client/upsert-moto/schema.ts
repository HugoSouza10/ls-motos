import { z } from "zod";

const numeroOpcional = z
  .string()
  .trim()
  .refine(
    (valor) => valor === "" || /^\d+$/.test(valor),
    "Informe um número inteiro válido.",
  )
  .transform((valor) => (valor === "" ? null : Number(valor)));

export const upsertMotoSchema = z.object({
  id: z.string().uuid().optional(),
  clienteId: z.string().uuid(),
  modelo: z.string().min(1, "Informe o modelo."),
  placa: z.string().min(1, "Informe a placa."),
  chassi: z.string().min(1, "Informe o chassi."),
  cor: z.string().min(1, "Informe a cor."),
  ano: numeroOpcional,
  cilindrada: numeroOpcional,
});

export type UpsertMotoSchema = z.input<typeof upsertMotoSchema>;
