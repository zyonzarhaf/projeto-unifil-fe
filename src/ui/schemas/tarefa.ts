import { z } from "zod/v4";

export const tarefa = z
  .object({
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

    // Horas com fração, no máximo 2 casas (a API usa decimal 8,2)
    horasGastas: z
      .union([
        z.literal(""),
        z.coerce
          .number()
          .min(0, { message: "Horas gastas não podem ser negativas" })
          .max(999999.99, { message: "Horas gastas acima do limite" }),
      ])
      .transform((val) => (val !== "" ? val : null)),

    prioridade: z
      .string()
      .trim()
      .max(50, { message: "Prioridade deve ter no máximo 50 caracteres" })
      .transform((val) => val || null),
  })
  // Datas "Y-m-d": a comparação de texto segue a ordem cronológica
  .refine(
    ({ dataInicio, dataFim }) =>
      !dataInicio || !dataFim || dataFim >= dataInicio,
    {
      message: "Fim não pode ser anterior ao início",
      path: ["dataFim"],
    }
  );
