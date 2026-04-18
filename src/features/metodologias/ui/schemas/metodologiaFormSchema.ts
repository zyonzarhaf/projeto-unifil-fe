import { z } from "zod/v4";

const metodologiaFormSchema = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome da metodologia é obrigatório" }),
});

export default metodologiaFormSchema;
