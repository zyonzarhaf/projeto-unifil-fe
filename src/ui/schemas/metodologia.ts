import { z } from "zod/v4";

export const metodologia = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome da metodologia é obrigatório" }),
});
