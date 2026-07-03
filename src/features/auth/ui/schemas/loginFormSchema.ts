import { z } from "zod/v4";

const loginFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Campo obrigatório" })
    .pipe(z.email({ message: "E-mail inválido" })),

  senha: z
    .string()
    .trim()
    .min(8, { message: "Senha deve ter pelo menos 8 caracteres" }),
});

export type LoginFormSchema = z.input<typeof loginFormSchema>;

export default loginFormSchema;
