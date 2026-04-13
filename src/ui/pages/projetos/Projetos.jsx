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

const Projetos = () => {
  return (
    <Container fluid>
      <Group justify="space-between" align="end" wrap="wrap" mb="lg">
        <Box>
          <Title order={3}>Listar Projetos</Title>
          <Text c="dimmed">
            Visão geral de todos os projetos
          </Text>
        </Box>

        <Button
          variant="filled"
          leftSection={<IconPlus />}
          component={NavLink}
          to="novo"
        >
          Cadastrar
        </Button>
      </Group>

      <Paper shadow="sm" p="lg" radius="md">
        <h3>Exibir Projetos</h3>
      </Paper>
    </Container>
  );
};

export default Projetos;
