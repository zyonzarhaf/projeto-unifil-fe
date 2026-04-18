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
import { loginFormSchema, type LoginFormSchema } from "../schemas";

const Login = () => {
  const { loginMutation } = useAuthenticationService();

  const form = useForm<LoginFormSchema>({
    initialValues: { email: "", password: "" },
    validate: zod4Resolver(loginFormSchema),
    validateInputOnBlur: true,
  });

  const handleSubmit = (values: LoginFormSchema) => {
    loginMutation.mutate(values);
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
          Login
        </Title>

        {loginMutation.isError && (
          <Alert icon={<IconAlertCircle size={16} />} mb="md" variant="outline">
            {loginMutation.error?.message || "Erro ao efetuar login"}
          </Alert>
        )}

        <form onSubmit={form.onSubmit(handleSubmit)}>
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
            {...form.getInputProps("password")}
          />
          <Button type="submit" fullWidth loading={loginMutation.isPending} mt="xl">
            Entrar
          </Button>
        </form>

        <Button component={Link} to="/register" variant="subtle" fullWidth mt="sm">
          Criar conta
        </Button>
      </Card>
    </Box>
  );
};

export default Login;
