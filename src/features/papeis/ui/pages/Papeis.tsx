import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import PapeisTable from "../components/PapeisTable";

const Papeis = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Papéis</Title>
        <Text c="dimmed">Visão geral de todos os papéis</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="novo">
        Cadastrar
      </Button>
    </Group>
    <PapeisTable />
  </Container>
);

export default Papeis;
