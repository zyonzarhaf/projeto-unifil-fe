import { z } from "zod/v4";

import { localDateStringToIsoDateString } from "@/ui/utils/formatters";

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

  titulo: z
    .string()
    .trim()
    .min(1, { message: "Nome do projeto é obrigatório" }),

  descricao: z
    .string()
    .trim()
    .transform(val => val || null),

  dataInicio: z
    .union([z.literal(""), z.iso.date()])
    .transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),

  dataFim: z
    .union([z.literal(""), z.iso.date()])
    .transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),

  dataVencimento: z
    .union([z.literal(""), z.iso.date()])
    .transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),
});

export default projetoFormSchema;
