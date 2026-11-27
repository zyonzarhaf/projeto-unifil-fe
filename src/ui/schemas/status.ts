import { z } from "zod/v4";

export const status = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome do status é obrigatório" }),
});
