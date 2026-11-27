import { Anchor, Box, Button, Text, TextInput, Title } from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";
import { Link } from "react-router";

import { useAuth } from "@/ui/context/useAuth";
import {
  esqueciASenha,
  type EsqueciASenhaFormSchema,
} from "@/ui/schemas/esqueciASenha";

import { AuthCard } from "../components/AuthCard";

export const EsqueciASenha = () => {
  const { forgotPasswordMutation } = useAuth();
  const [submitted, setSubmitted] = useState(false);

  const form = useForm({
    initialValues: { email: "" },
    validate: schemaResolver(esqueciASenha),
    validateInputOnBlur: true,
  });

  const submit = async (formData: EsqueciASenhaFormSchema) => {
    const parsed = esqueciASenha.parse(formData);

    try {
      await forgotPasswordMutation.mutateAsync(parsed);
      setSubmitted(true);
    } catch (error: unknown) {
      const err = error as {
        validation?: Record<string, string>;
        message?: string;
      };
      if (err.validation?.email) {
        form.setFieldError("email", err.validation.email);
      }
    }
  };

  if (submitted) {
    return (
      <AuthCard>
        <Box ta="center" py="md">
          <Title order={4} mb="sm">
            Verifique seu e-mail
          </Title>
          <Text c="dimmed" mb="md">
            Se o e-mail estiver cadastrado, você receberá um link para redefinir
            sua senha.
          </Text>
          <Anchor component={Link} to="/" size="sm">
            Voltar ao login
          </Anchor>
        </Box>
      </AuthCard>
    );
  }

  return (
    <AuthCard>
      <Title order={4} ta="center" my="sm" fw="normal">
        Esqueci minha senha
      </Title>
      <Text c="dimmed" ta="center" mb="md">
        Informe seu e-mail para receber o link de redefinição.
      </Text>

      <form onSubmit={form.onSubmit((data) => submit(data))}>
        <TextInput
          required
          label="E-mail"
          placeholder="Digite seu e-mail"
          type="email"
          {...form.getInputProps("email")}
        />

        <Button type="submit" fullWidth mt="xl">
          Enviar link de redefinição
        </Button>
      </form>

      <Text ta="center" mt="md">
        <Anchor component={Link} to="/" size="sm">
          Voltar ao login
        </Anchor>
      </Text>
    </AuthCard>
  );
};
