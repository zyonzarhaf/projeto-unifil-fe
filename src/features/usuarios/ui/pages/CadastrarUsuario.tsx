import { Box, Container, Group, Text, Title } from "@mantine/core";
import { useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components";

import UsuarioForm from "../components/UsuarioForm";

const CadastrarUsuario = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/usuarios", label: "Listar Usuários" },
    { url: id ? `/usuarios/${id}/editar` : "/usuarios/novo", label: id ? "Editar" : "Cadastrar" },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Usuário</Title>
          <Text c="dimmed">{id ? "Editar dados do" : "Cadastrar novo"} usuário</Text>
        </Box>
      </Group>
      <UsuarioForm id={id} />
    </Container>
  );
};

export default CadastrarUsuario;
