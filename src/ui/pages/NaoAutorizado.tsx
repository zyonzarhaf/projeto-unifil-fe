import { Button, Divider, Group, Stack, Text, Title } from "@mantine/core";
import { useNavigate } from "react-router";

const NaoAutorizado = () => {
  const navigate = useNavigate();

  return (
    <Stack h="100vh" justify="center" align="center">
      <Group>
        <Title order={2}>403</Title>
        <Divider orientation="vertical" />
        <Text>Você não tem permissão para acessar esta página.</Text>
      </Group>
      <Button onClick={() => navigate(-1)}>Voltar</Button>
    </Stack>
  );
};

export default NaoAutorizado;
