import { z } from "zod/v4";

export const organizacao = z.object({
  nome: z
    .string()
    .trim()
    .min(1, "Campo obrigatório")
    .max(100, "Máximo de 100 caracteres"),
  slug: z
    .string()
    .trim()
    .transform((val) => val || null),
  email: z
    .string()
    .trim()
    .max(100, "Máximo de 100 caracteres")
    .pipe(z.union([z.literal(""), z.email("E-mail inválido")]))
    .transform((val) => val || null),
  cpfCnpj: z
    .string()
    .trim()
    .max(18, "Máximo de 18 caracteres")
    .transform((val) => val || null),
});

export type OrganizacaoFormSchema = z.input<typeof organizacao>;
