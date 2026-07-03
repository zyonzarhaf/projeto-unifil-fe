import { Anchor, Button, PasswordInput, Text, TextInput, Title } from "@mantine/core";
import { Link } from "react-router";

import { useRedefinicaoDeSenhaForm } from "../hooks";

const RedefinicaoDeSenhaForm = ({ token, email }: { token: string; email: string }) => {
  const form = useRedefinicaoDeSenhaForm(token, email);

  return (
    <>
      <Title order={4} ta="center" my="sm" fw="normal">
        Redefinir senha
      </Title>

      <form onSubmit={form.onSubmit((data) => form.submit(data))}>
        <TextInput
          label="E-mail"
          value={email}
          readOnly
          mb="sm"
          styles={{ input: { opacity: 0.7 } }}
        />

        <PasswordInput
          required
          label="Nova senha"
          placeholder="Mínimo 8 caracteres"
          mb="sm"
          {...form.getInputProps("senha")}
        />

        <PasswordInput
          required
          label="Confirmar senha"
          placeholder="Repita a nova senha"
          {...form.getInputProps("confirmacaoDaSenha")}
        />

        {form.error && (
          <Text c="var(--mantine-color-error)" ta="center" mt="sm">
            {form.error}
          </Text>
        )}

        <Button type="submit" fullWidth mt="xl">
          Redefinir senha
        </Button>
      </form>

      <Text ta="center" mt="md">
        <Anchor component={Link} to="/" size="sm">
          Voltar ao login
        </Anchor>
      </Text>
    </>
  );
};

export default RedefinicaoDeSenhaForm;
