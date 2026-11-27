import { z } from "zod/v4";

export const usuario = z
  .object({
    nome: z.string().trim().min(1, "Campo obrigatório"),
    sobrenome: z.string().trim().min(1, "Campo obrigatório"),
    usuario: z.string().trim().min(1, "Campo obrigatório"),
    email: z
      .string()
      .trim()
      .min(1, "Campo obrigatório")
      .pipe(z.email("E-mail inválido")),
    senha: z.string(),
    confirmacaoDaSenha: z.string(),
    organizacoesPapeis: z.array(
      z.object({
        organizacaoId: z.string().transform(Number),
        papel: z
          .string()
          .nullable()
          .transform((val) => val || undefined),
      })
    ),
  })
  .refine(
    (data) => {
      if (data.senha && data.senha !== data.confirmacaoDaSenha) return false;

      return true;
    },
    { message: "As senhas não coincidem", path: ["confirmacaoDaSenha"] }
  );

export type UsuarioFormSchema = z.input<typeof usuario>;
