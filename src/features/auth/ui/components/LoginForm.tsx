import { Anchor, Button, PasswordInput, Text, TextInput, Title } from "@mantine/core";
import { Link } from "react-router";

import useLoginForm from "../hooks/useLoginForm";

const LoginForm = () => {
  const form = useLoginForm();

  return (
    <>
      <Title order={3} mb="md" fw={600}>
        Login
      </Title>

      <form onSubmit={form.onSubmit((formData) => form.submit(formData))}>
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

        {form.credentialsError && (
          <Text c="var(--mantine-color-error)" ta="center" mt="sm">
            {form.credentialsError}
          </Text>
        )}

        <Button type="submit" fullWidth loading={form.submitting} mt="xl">
          Entrar
        </Button>
      </form>
    </>
  );
};

export default LoginForm;
