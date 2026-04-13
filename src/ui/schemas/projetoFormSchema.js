import { z } from "zod/v4";

const projetoFormSchema = z.object({
  metodologiaId: z
    .preprocess(val => val || "", z.string().trim().min(1, {
      message: "Metodologia é obrigatória" 
    }))
    .transform(val => val ? Number(val) : null),

  statusId: z
    .preprocess(val => val || "", z.string().trim().min(1, {
      message: "Status é obrigatório" 
    }))
    .transform(val => val ? Number(val) : null),

  nome: z
    .string()
    .trim()
    .min(1, { message: "Nome do projeto é obrigatório" }),

  descricao: z
    .string()
    .trim()
    .transform(val => val || null),

  dataInicio: z
    .iso.date()
    .nullish()
    .transform(val => val || null),

  dataFim: z
    .iso.date()
    .nullish()
    .transform(val => val || null),

  dataVencimento: z
    .iso.date()
    .nullish()
    .transform(val => val || null),
});

export default projetoFormSchema;
