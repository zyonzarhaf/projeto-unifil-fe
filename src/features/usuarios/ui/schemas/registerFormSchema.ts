import { z } from "zod/v4";

export const registerFormSchema = z
  .object({
    nome: z.string().trim().min(1, { message: "Campo obrigatório" }),
    sobrenome: z.string().trim().min(1, { message: "Campo obrigatório" }),
    usuario: z.string().trim().min(1, { message: "Campo obrigatório" }),
    email: z.string().trim().min(1, { message: "Campo obrigatório" }).email({ message: "Email inválido" }),
    password: z.string().trim().min(8, { message: "Senha deve ter pelo menos 8 caracteres" }),
    password_confirmation: z.string().trim().min(8, { message: "Senha deve ter pelo menos 8 caracteres" }),
  })
  .refine((data) => data.password === data.password_confirmation, {
    message: "As senhas não coincidem",
    path: ["password_confirmation"],
  });

export type RegisterFormSchema = z.infer<typeof registerFormSchema>;
