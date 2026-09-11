import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import type { CustomError } from "@/infrastructure/api-client";

import { AuthenticationMapper, MeMapper, readTokenPayload } from "../../infrastructure";
import { loginFormSchema, type LoginFormSchema } from "../schemas";

import useAuthentication from "./useAuthenticationService";

const useLoginForm = () => {
  const navigate = useNavigate();

  const { loginMutation } = useAuthentication({
    onLoginSuccess: () => {
      const claims = readTokenPayload();
      const user = claims ? MeMapper.toMe(claims) : null;

      const path = user?.usuarioPermissoes.includes("organizacoes.access")
        ? "/super-admin/configuracoes/organizacoes"
        : "/organizacoes";
      navigate(path);
    },
  });
  const [formError, setFormError] = useState<string | null>(null);

  const form = useForm({
    initialValues: { email: "", senha: "" },
    validate: schemaResolver(loginFormSchema),
    validateInputOnBlur: true,
    onValuesChange: () => setFormError(null),
  });

  const submit = useCallback(
    async (formData: LoginFormSchema) => {
      const parsed = loginFormSchema.parse(formData);
      const dto = AuthenticationMapper.toLoginDto(parsed);
      try {
        await loginMutation.mutateAsync(dto);
      } catch (error: unknown) {
        const err = error as CustomError;

        /*
         * O backend responde com 422 e corpo:
         * { errors: { email: ["Credenciais inválidas"] } }
         *
         * O erro é atribuído ao campo "email" por convenção do
         * backend (Auth::attempt falha → ValidationException com
         * key "email"), mas representa uma falha de credenciais
         * genérica — não significa que apenas o email está errado.
         */
        if (err.status === 422 && err.validation?.email?.[0]) {
          form.setFieldError("email", true);
          form.setFieldError("senha", true);
          setFormError(err.validation.email[0]);
        }
      }
    },
    [loginMutation]
  );

  return {
    ...form,
    formError,
    submit,
  };
};

export default useLoginForm;
