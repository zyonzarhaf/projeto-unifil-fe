import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import EtapasTable from "../components/EtapasTable";

const Etapas = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Etapas</Title>
        <Text c="dimmed">Visão geral de todas as etapas</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="nova">
        Cadastrar
      </Button>
    </Group>
    <EtapasTable />
  </Container>
);

export default Etapas;
