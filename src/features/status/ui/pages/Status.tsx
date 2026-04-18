import { Box, Button, Container, Group, Text, Title } from "@mantine/core";
import { IconPlus } from "@tabler/icons-react";
import { NavLink } from "react-router";

import StatusTable from "../components/StatusTable";

const Status = () => (
  <Container fluid>
    <Group justify="space-between" align="end" wrap="wrap" mb="lg">
      <Box>
        <Title order={3}>Listar Status</Title>
        <Text c="dimmed">Visão geral de todos os status</Text>
      </Box>
      <Button leftSection={<IconPlus />} component={NavLink} to="novo">
        Cadastrar
      </Button>
    </Group>
    <StatusTable />
  </Container>
);

export default Status;
