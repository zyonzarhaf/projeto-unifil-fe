import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import MetodologiasTable from "../components/MetodologiasTable";

const Metodologias = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Metodologias</Title>
        <Text c="dimmed">Visão geral de todas as metodologias</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="nova">
        Cadastrar
      </Button>
    </Group>
    <MetodologiasTable />
  </Container>
);

export default Metodologias;
