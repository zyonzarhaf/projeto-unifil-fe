import { z } from "zod/v4";

export const loginFormSchema = z.object({
  email: z.string().trim().min(1, { message: "Campo obrigatório" }).email({ message: "Email inválido" }),
  password: z.string().trim().min(8, { message: "Senha deve ter pelo menos 8 caracteres" }),
});

export type LoginFormSchema = z.infer<typeof loginFormSchema>;
