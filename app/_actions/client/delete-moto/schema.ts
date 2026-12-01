import { z } from "zod";

export const deleteMotoSchema = z.object({
  id: z.string().uuid(),
});

export type DeleteMotoSchema = z.infer<typeof deleteMotoSchema>;
