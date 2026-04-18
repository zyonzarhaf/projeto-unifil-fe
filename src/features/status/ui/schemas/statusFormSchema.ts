import { z } from "zod/v4";

const statusFormSchema = z.object({
  descricao: z
    .string()
    .trim()
    .min(1, { message: "Nome do status é obrigatório" }),
});

export default statusFormSchema;
