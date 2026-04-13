import { Button, Stack, Title, Text, Divider, Group }  from "@mantine/core";
import { useNavigate } from "react-router";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Stack h="100vh" justify="center" align="center">
      <Group>
        <Title order={2} c="dark.8">
          404
        </Title>
        <Divider orientation="vertical" />
        <Text>
          A página ou o recurso que você está procurando não foram encontrados.
        </Text>
      </Group> 
      <Button onClick={() => navigate(-1)}>
        Voltar
      </Button>
    </Stack>
  );
};

export default NotFound;
