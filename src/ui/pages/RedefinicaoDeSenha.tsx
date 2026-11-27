import {
  Anchor,
  Button,
  Card,
  Center,
  PasswordInput,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router";

import { useAuth } from "@/ui/context/useAuth";
import {
  redefinicaoDeSenha,
  type RedefinicaoDeSenhaFormSchema,
} from "@/ui/schemas/redefinicaoDeSenha";

import { AuthCard } from "../components/AuthCard";

export const RedefinicaoDeSenha = () => {
  const [searchParams] = useSearchParams();
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const navigate = useNavigate();
  const { resetPasswordMutation } = useAuth();
  const [error, setError] = useState<string | null>(null);

  // Hooks não podem ficar depois do retorno antecipado abaixo
  const form = useForm({
    initialValues: { senha: "", confirmacaoDaSenha: "" },
    validate: schemaResolver(redefinicaoDeSenha),
    validateInputOnBlur: true,
  });

  if (!token || !email) {
    return (
      <Center mih="100vh">
        <Card shadow="xl" w={400} maw="90vw" ta="center" p="xl">
          <Title order={4} mb="sm">
            Link inválido
          </Title>
          <Text c="dimmed" mb="md">
            O link de redefinição de senha é inválido ou está incompleto.
          </Text>
          <Anchor component={Link} to="/" size="sm">
            Voltar ao login
          </Anchor>
        </Card>
      </Center>
    );
  }

  const submit = async (formData: RedefinicaoDeSenhaFormSchema) => {
    setError(null);

    const parsed = redefinicaoDeSenha.parse(formData);
    const dados = {
      token,
      email,
      senha: parsed.senha,
      confirmacaoDaSenha: parsed.confirmacaoDaSenha,
    };

    try {
      await resetPasswordMutation.mutateAsync(dados);
      navigate("/?reset=success");
    } catch (err: unknown) {
      const e = err as {
        validation?: Record<string, string>;
        message?: string;
      };
      setError(
        e.validation?.email ??
          e.validation?.password ??
          e.message ??
          "Erro ao redefinir senha."
      );
    }
  };

  return (
    <AuthCard>
      <Title order={4} ta="center" my="sm" fw="normal">
        Redefinir senha
      </Title>

      <form onSubmit={form.onSubmit((data) => submit(data))}>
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

        {error && (
          <Text c="var(--app-state-error)" ta="center" mt="sm">
            {error}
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
    </AuthCard>
  );
};
