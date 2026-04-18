import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import ProjetosTable from "../components/ProjetosTable";

const Projetos = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Projetos</Title>
        <Text c="dimmed">Visão geral de todos os projetos</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="novo">
        Cadastrar
      </Button>
    </Group>
    <ProjetosTable />
  </Container>
);

export default Projetos;
