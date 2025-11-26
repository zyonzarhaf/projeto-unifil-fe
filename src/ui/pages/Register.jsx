import {
  Alert,
  Box,
  Button,
  Center,
  Container,
  Paper,
  PasswordInput,
  Stack,
  TextInput,
  Title,
} from "@mantine/core";
import { IconAlertCircle } from "@tabler/icons-react";
import { useRegister } from "../hooks";

const Register = () => {
  const { form, submit, loading, error } = useRegister();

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
          <Title order={3} ta="center" mb="md">
            Cadastrar Usuário
          </Title>

          {error && (
            <Alert 
              icon={<IconAlertCircle size={16} />} 
              color="red"
              mb="md"
              variant="light"
            >
              {error.message}
            </Alert>
          )}

          <form onSubmit={form.onSubmit(submit)}>
            <Stack>
              <TextInput
                label="Nome"
                placeholder="Digite seu nome"
                type="text"
                required
                {...form.getInputProps("name")}
              />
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

              <PasswordInput
                label="Confirmar Senha"
                placeholder="Digite sua senha novamente"
                required
                {...form.getInputProps("password_confirmation")}
              />

              <Button 
                type="submit" 
                fullWidth 
                mt="xl"
                loading={loading}
                size="md"
              >
                Cadastrar
              </Button>
            </Stack>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;
