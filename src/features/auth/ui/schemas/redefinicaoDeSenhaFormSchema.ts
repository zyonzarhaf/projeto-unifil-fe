import { z } from "zod/v4";

const redefinicaoDeSenhaFormSchema = z
  .object({
    senha: z
      .string()
      .trim()
      .min(8, { message: "Mínimo de 8 caracteres" }),
    confirmacaoDaSenha: z
      .string()
      .trim()
      .min(1, { message: "Campo obrigatório" }),
  })
  .refine((data) => data.senha === data.confirmacaoDaSenha, {
    path: ["confirmacaoDaSenha"],
    message: "As senhas não coincidem",
  });

export type RedefinicaoDeSenhaFormSchema = z.input<typeof redefinicaoDeSenhaFormSchema>;

export default redefinicaoDeSenhaFormSchema;
