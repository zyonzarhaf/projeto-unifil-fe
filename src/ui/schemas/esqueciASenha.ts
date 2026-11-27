import { z } from "zod/v4";

export const esqueciASenha = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Campo obrigatório" })
    .pipe(z.email({ message: "E-mail inválido" })),
});

export type EsqueciASenhaFormSchema = z.input<typeof esqueciASenha>;
