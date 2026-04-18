import {
  Alert,
  Box,
  Button,
  Card,
  PasswordInput,
  TextInput,
  Title,
} from "@mantine/core";
import { useForm } from "@mantine/form";
import { IconAlertCircle } from "@tabler/icons-react";
import { zod4Resolver } from "mantine-form-zod-resolver";
import { Link } from "react-router-dom";

import useAuthenticationService from "../hooks/useAuthenticationService";
import { registerFormSchema, type RegisterFormSchema } from "../schemas";

const Register = () => {
  const { registerMutation } = useAuthenticationService();

  const form = useForm<RegisterFormSchema>({
    initialValues: {
      nome: "",
      sobrenome: "",
      usuario: "",
      email: "",
      password: "",
      password_confirmation: "",
    },
    validate: zod4Resolver(registerFormSchema),
    validateInputOnBlur: true,
  });

  const handleSubmit = (values: RegisterFormSchema) => {
    registerMutation.mutate(values);
  };

  return (
    <Box
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Card shadow="xl" w={400} p="xl">
        <Title order={3} ta="center" mb="md">
          Criar Conta
        </Title>

        {registerMutation.isError && (
          <Alert icon={<IconAlertCircle size={16} />} mb="md" variant="outline">
            {registerMutation.error?.message || "Erro ao registrar"}
          </Alert>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
          <TextInput required label="Nome" placeholder="Nome" mb="sm" {...form.getInputProps("nome")} />
          <TextInput required label="Sobrenome" placeholder="Sobrenome" mb="sm" {...form.getInputProps("sobrenome")} />
          <TextInput required label="Usuário" placeholder="Usuário" mb="sm" {...form.getInputProps("usuario")} />
          <TextInput required label="E-mail" placeholder="E-mail" type="email" mb="sm" {...form.getInputProps("email")} />
          <PasswordInput required label="Senha" placeholder="Senha" mb="sm" {...form.getInputProps("password")} />
          <PasswordInput required label="Confirmar Senha" placeholder="Confirmar senha" {...form.getInputProps("password_confirmation")} />
          <Button type="submit" fullWidth loading={registerMutation.isPending} mt="xl">
            Registrar
          </Button>
        </form>

        <Button component={Link} to="/" variant="subtle" fullWidth mt="sm">
          Já tenho conta
        </Button>
      </Card>
    </Box>
  );
};

export default Register;
