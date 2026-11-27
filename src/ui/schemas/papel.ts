import { z } from "zod/v4";

export const papel = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome do papel é obrigatório" }),
});
