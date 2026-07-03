import { Anchor, Box, Button, Text, TextInput, Title } from "@mantine/core";
import { Link } from "react-router";

import { useEsqueciASenhaForm } from "../hooks";

const EsqueciASenhaForm = () => {
  const form = useEsqueciASenhaForm();

  if (form.submitted) {
    return (
      <Box ta="center" py="md">
        <Title order={4} mb="sm">
          Verifique seu e-mail
        </Title>
        <Text c="dimmed" mb="md">
          Se o e-mail estiver cadastrado, você receberá um link para redefinir sua senha.
        </Text>
        <Anchor component={Link} to="/" size="sm">
          Voltar ao login
        </Anchor>
      </Box>
    );
  }

  return (
    <>
      <Title order={4} ta="center" my="sm" fw="normal">
        Esqueci minha senha
      </Title>
      <Text c="dimmed" ta="center" mb="md">
        Informe seu e-mail para receber o link de redefinição.
      </Text>

      <form onSubmit={form.onSubmit((data) => form.submit(data))}>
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
    </>
  );
};

export default EsqueciASenhaForm;
