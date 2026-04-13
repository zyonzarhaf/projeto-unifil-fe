import {
  Box,
  Button,
  Container,
  Group,
  Paper,
  Text,
  Title,
} from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

const Metodologias = () => {
  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <Title order={3}>Listar Metodologias</Title>
          <Text c="dimmed">
            Visão geral de todas as metodologias
          </Text>
        </Box>

        <Button
          variant="filled"
          leftSection={<IconPlus />}
          component={NavLink}
          to="nova"
        >
          Cadastrar
        </Button>
      </Group>

      <Paper shadow="sm" p="lg" radius="md">
        <h3>Exibir Metodologias</h3>
      </Paper>
    </Container>
  );
};

export default Metodologias;
