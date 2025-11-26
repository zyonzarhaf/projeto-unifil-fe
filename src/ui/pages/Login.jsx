import {
  Alert,
  Box,
  Button,
  Center,
  Container,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import { NavLink } from "react-router-dom";
import { useLogin } from "../hooks";

const Login = () => {
  const { form, login, loginLoading, loginError, error } = useLogin();

  return (
    <Box
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "#f5f5f5",
      }}
    >
      <Container size={420}>
        <Paper shadow="xl" p="xl" radius="md">
          <Title order={2} ta="center" mb="md">
            Efetuar Login
          </Title>

          {loginError && (
            <Alert 
              icon={<IconAlertCircle size={16} />} 
              color="red"
              mb="md"
              variant="light"
            >
              {error.message}
            </Alert>
          )}

          <form onSubmit={form.onSubmit(login)}>
            <Stack>
              <TextInput
                label="E-mail"
                placeholder="Digite seu e-mail"
                type="email"
                required
                {...form.getInputProps("email")}
              />

              <PasswordInput
                label="Senha"
                placeholder="Digite sua senha"
                required
                {...form.getInputProps("password")}
              />

              <Button 
                type="submit" 
                fullWidth 
                mt="xl"
                loading={loginLoading}
                size="md"
              >
                Entrar
              </Button>
            </Stack>
          </form>

          <Text mt="md" ta="center">
            Ainda não possui uma conta?
            {" "}
            <NavLink to="/register">
              Cadastre-se
            </NavLink>
          </Text>
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;
