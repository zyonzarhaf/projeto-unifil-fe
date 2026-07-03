import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useState } from "react";
import { useNavigate } from "react-router";

import { AuthenticationMapper } from "../../infrastructure";
import { loginFormSchema, type LoginFormSchema } from "../schemas";

import useAuthenticationService from "./useAuthenticationService";

const useLoginForm = () => {
  const navigate = useNavigate();

  const { loginMutation } = useAuthenticationService({
    onLoginSuccess: (me) => {
      const path = me.usuarioPermissoes.includes("organizacoes.access")
        ? "/super-admin/configuracoes/organizacoes"
        : "/organizacoes";
      navigate(path);
    },
  });
  const [credentialsError, setCredentialsError] = useState<string | null>(null);

  const form = useForm({
    initialValues: { email: "", senha: "" },
    validate: schemaResolver(loginFormSchema),
    validateInputOnBlur: true,
    onValuesChange: () => setCredentialsError(null),
  });

  const submit = useCallback(
    async (formData: LoginFormSchema) => {
      const parsed = loginFormSchema.parse(formData);
      const dto = AuthenticationMapper.toLoginDto(parsed);
      try {
        await loginMutation.mutateAsync(dto);
      } catch (error: unknown) {
        const err = error as {
          status?: number;
          validation?: Record<string, string>;
        };
        if (err.status === 422 && err.validation?.email) {
          form.setFieldError("email", true);
          form.setFieldError("senha", true);
          setCredentialsError(err.validation.email);
        }
      }
    },
    [loginMutation]
  );

  return {
    ...form,
    credentialsError,
    submit,
  };
};

export default useLoginForm;
