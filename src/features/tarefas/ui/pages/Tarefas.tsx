import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import TarefasTable from "../components/TarefasTable";

const Tarefas = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Tarefas</Title>
        <Text c="dimmed">Visão geral de todas as tarefas</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="nova">
        Cadastrar
      </Button>
    </Group>
    <TarefasTable />
  </Container>
);

export default Tarefas;
