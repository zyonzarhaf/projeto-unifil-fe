import { z } from "zod/v4";

import { localDateStringToIsoDateString } from "@/ui/utils/formatters";

const tarefaFormSchema = z.object({
  titulo: z.string().trim().min(1, { message: "Título é obrigatório" }),

  descricao: z
    .string()
    .trim()
    .transform((val) => val || null)
    .nullish(),

  projetoId: z
    .preprocess((val) => val || "", z.string().trim().min(1, { message: "Projeto é obrigatório" }))
    .transform((val) => (val ? Number(val) : null)),

  statusId: z
    .preprocess((val) => val || "", z.string().trim().min(1, { message: "Status é obrigatório" }))
    .transform((val) => (val ? Number(val) : null)),

  usuarioId: z
    .preprocess((val) => val || "", z.string().trim().min(1, { message: "Responsável é obrigatório" }))
    .transform((val) => (val ? Number(val) : null)),

  etapaId: z
    .string()
    .nullish()
    .transform((val) => (val ? Number(val) : null)),

  dataInicio: z.union([z.literal(""), z.iso.date()]).transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),
  dataFim: z.union([z.literal(""), z.iso.date()]).transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),
  dataVencimento: z.union([z.literal(""), z.iso.date()]).transform((val) => val !== "" ? localDateStringToIsoDateString(val) : null),
});

export default tarefaFormSchema;
