import { z } from "zod/v4";

export const tarefa = z.object({
  titulo: z.string().trim().min(1, { message: "Título é obrigatório" }),

  descricao: z
    .string()
    .trim()
    .transform((val) => val || null)
    .nullish(),

  statusId: z
    .preprocess(
      (val) => val || "",
      z.string().trim().min(1, { message: "Status é obrigatório" })
    )
    .transform((val) => (val ? Number(val) : null)),

  usuarioId: z
    .preprocess(
      (val) => val || "",
      z.string().trim().min(1, { message: "Responsável é obrigatório" })
    )
    .transform((val) => (val ? Number(val) : null)),

  etapaId: z
    .string()
    .nullish()
    .transform((val) => (val ? Number(val) : null)),

  dataInicio: z.string().transform((val) => val || null),
  dataFim: z.string().transform((val) => val || null),
});
