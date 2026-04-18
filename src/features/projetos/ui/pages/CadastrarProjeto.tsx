import { Box, Container, Group, Text, Title } from "@mantine/core";
import { useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components";

import ProjetoForm from "../components/ProjetoForm";

const CadastrarProjeto = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/projetos", label: "Listar Projetos" },
    { url: id ? `/projetos/${id}/editar` : "/projetos/novo", label: id ? "Editar" : "Cadastrar" },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Projeto</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar novo"} projeto</Text>
        </Box>
      </Group>
      <ProjetoForm id={id} />
    </Container>
  );
};

export default CadastrarProjeto;
