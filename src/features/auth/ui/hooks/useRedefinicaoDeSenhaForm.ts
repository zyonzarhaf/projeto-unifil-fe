import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import { useService } from "@/ui/context";

import { AuthenticationMapper } from "../../infrastructure";
import { redefinicaoDeSenhaFormSchema, type RedefinicaoDeSenhaFormSchema } from "../schemas";

const useRedefinicaoDeSenhaForm = (token: string, email: string) => {
  const authenticationService = useService("authenticationService");
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const form = useForm({
    initialValues: { senha: "", confirmacaoDaSenha: "" },
    validate: schemaResolver(redefinicaoDeSenhaFormSchema),
    validateInputOnBlur: true,
  });

  const submit = useCallback(
    async (formData: RedefinicaoDeSenhaFormSchema) => {
      setError(null);
      const parsed = redefinicaoDeSenhaFormSchema.parse(formData);
      const dto = AuthenticationMapper.toRedefinicaoDeSenhaDto({
        token,
        email,
        senha: parsed.senha,
        confirmacaoDaSenha: parsed.confirmacaoDaSenha,
      });
      try {
        await authenticationService.resetPassword(dto);
        navigate("/?reset=success");
      } catch (err: unknown) {
        const e = err as { validation?: Record<string, string>; message?: string };
        setError(
          e.validation?.email ??
            e.validation?.password ??
            e.message ??
            "Erro ao redefinir senha."
        );
      }
    },
    [authenticationService, token, email, navigate]
  );

  return { ...form, error, submit };
};

export default useRedefinicaoDeSenhaForm;
