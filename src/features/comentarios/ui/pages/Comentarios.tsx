import { Box, Container, Text, Title } from "@mantine/core";

import ComentariosTable from "../components/ComentariosTable";

const Comentarios = () => (
  <Container fluid>
    <Box mb="lg">
      <Title order={3}>Listar Comentários</Title>
      <Text c="dimmed">Visão geral de todos os comentários</Text>
    </Box>
    <ComentariosTable />
  </Container>
);

export default Comentarios;
