import { z } from "zod/v4";

const usuarioFormSchema = z.object({
  nome: z.string().trim().min(1, { message: "Nome é obrigatório" }),
  sobrenome: z.string().trim().min(1, { message: "Sobrenome é obrigatório" }),
  usuario: z.string().trim().min(1, { message: "Usuário é obrigatório" }),
  email: z.string().trim().email({ message: "Email inválido" }),
  password: z.string().min(8, { message: "Mínimo 8 caracteres" }).or(z.literal("")),
  password_confirmation: z.string().or(z.literal("")),
}).refine((data) => data.password === data.password_confirmation, {
  message: "Senhas não conferem",
  path: ["password_confirmation"],
});

export default usuarioFormSchema;
