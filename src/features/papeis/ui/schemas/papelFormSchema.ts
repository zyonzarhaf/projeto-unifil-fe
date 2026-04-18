import { z } from "zod/v4";

const papelFormSchema = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome do papel é obrigatório" }),
});

export default papelFormSchema;
