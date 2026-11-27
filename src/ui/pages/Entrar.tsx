import {
  Anchor,
  Button,
  MantineProvider,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";
import { Link, useNavigate } from "react-router";

import { type CustomError } from "@/core/infrastructure/http/apiClient";
import { useAuth } from "@/ui/context/useAuth";
import { login, type LoginFormSchema } from "@/ui/schemas/login";

import { AuthCard } from "../components/AuthCard";

/**
 * PALIATIVO: Força tema claro na página de login
 * independente da preferência do usuário.
 * No tema escuro a página de login apresenta problemas
 * visuais (botões ilegíveis, contraste ruim).
 * TODO: Remover quando o tema escuro for devidamente
 * implementado.
 */
export const Entrar = () => {
  const navigate = useNavigate();
  const [formError, setFormError] = useState<string | null>(null);

  const { loginMutation } = useAuth();

  const form = useForm({
    initialValues: { email: "", senha: "" },
    validate: schemaResolver(login),
    validateInputOnBlur: true,
    onValuesChange: () => setFormError(null),
  });

  const submit = async (formData: LoginFormSchema) => {
    const parsed = login.parse(formData);

    try {
      const user = await loginMutation.mutateAsync(parsed);

      const path = user?.permissoes.includes("backoffice.acessar")
        ? "/usuarios"
        : "/sessao/organizacao";
      navigate(path);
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
  };

  return (
    <MantineProvider forceColorScheme="light">
      <AuthCard>
        <Title order={3} mb="md" fw={600}>
          Login
        </Title>

        <form onSubmit={form.onSubmit((formData) => submit(formData))}>
          <TextInput
            required
            label="E-mail"
            placeholder="Digite seu e-mail"
            type="email"
            mb="sm"
            {...form.getInputProps("email")}
          />

          <PasswordInput
            required
            label="Senha"
            placeholder="Digite sua senha"
            {...form.getInputProps("senha")}
          />

          <Text ta="left" mt="xs">
            <Anchor component={Link} to="/esqueci-a-senha" size="sm">
              Esqueci minha senha
            </Anchor>
          </Text>

          {formError && (
            <Text c="var(--app-state-error)" ta="center" mt="sm">
              {formError}
            </Text>
          )}

          <Button type="submit" fullWidth loading={form.submitting} mt="xl">
            Entrar
          </Button>
        </form>
      </AuthCard>
    </MantineProvider>
  );
};
