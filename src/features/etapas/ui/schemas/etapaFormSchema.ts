import { z } from "zod/v4";

const etapaFormSchema = z.object({
  descricao: z.string().trim().min(1, { message: "Descrição é obrigatória" }),
  metodologiaId: z
    .preprocess((val) => val || "", z.string().trim().min(1, { message: "Metodologia é obrigatória" }))
    .transform((val) => (val ? Number(val) : null)),
  duracao: z
    .union([z.literal(""), z.coerce.number().int().positive()])
    .transform((val) => (val !== "" ? val : null)),
  ordem: z
    .union([z.literal(""), z.coerce.number().int()])
    .transform((val) => (val !== "" ? val : null)),
});

export default etapaFormSchema;
