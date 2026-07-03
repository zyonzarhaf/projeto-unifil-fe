import { z } from "zod/v4";

const esqueciASenhaFormSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Campo obrigatório" })
    .pipe(z.email({ message: "E-mail inválido" })),
});

export type EsqueciASenhaFormSchema = z.input<typeof esqueciASenhaFormSchema>;

export default esqueciASenhaFormSchema;
