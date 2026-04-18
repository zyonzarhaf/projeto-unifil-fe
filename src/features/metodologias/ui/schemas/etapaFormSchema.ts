import { z } from "zod/v4";

const etapaFormSchema = z.object({
  descricao: z.string().trim().min(1, { message: "Descrição é obrigatória" }),
  duracao: z.union([z.number().positive(), z.nan()]).nullable().optional(),
});

export default etapaFormSchema;
