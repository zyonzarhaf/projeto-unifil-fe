import { z } from "zod/v4";

const usuarioFormSchema = z
  .object({
    nome: z
      .string()
      .trim()
      .min(1, "Campo obrigatório"),
    sobrenome: z
      .string()
      .trim()
      .min(1, "Campo obrigatório"),
    usuario: z
      .string()
      .trim(),
    email: z
      .string()
      .trim()
      .min(1, "Campo obrigatório")
      .pipe(z.email("E-mail inválido")),
    senha: z
      .string(),
    confirmacaoDaSenha: z
      .string(),
    organizacaoIds: z
      .array(z.string())
      .optional()
      .transform((val) => (val && val.length > 0 ? val.map(Number) : undefined)),
    role: z
      .union([z.literal(""), z.string(), z.null()])
      .transform((val) => (val && val !== "" ? val : null)),
  })
  .refine(
    (data) => {
      if (data.senha && data.senha !== data.confirmacaoDaSenha) return false;
      return true;
    },
    { message: "As senhas não coincidem", path: ["confirmacaoDaSenha"] }
  );

export type UsuarioFormSchema = z.input<typeof usuarioFormSchema>;

export default usuarioFormSchema;
