import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import UsuariosTable from "../components/UsuariosTable";

const Usuarios = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Usuários</Title>
        <Text c="dimmed">Visão geral de todos os usuários</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="novo">
        Cadastrar
      </Button>
    </Group>
    <UsuariosTable />
  </Container>
);

export default Usuarios;
