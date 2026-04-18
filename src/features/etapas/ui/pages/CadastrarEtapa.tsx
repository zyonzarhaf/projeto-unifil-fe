import { Box, Container, Group, Text, Title } from "@mantine/core";
import { useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components";

import EtapaForm from "../components/EtapaForm";

const CadastrarEtapa = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/etapas", label: "Listar Etapas" },
    { url: id ? `/etapas/${id}/editar` : "/etapas/nova", label: id ? "Editar" : "Cadastrar" },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Etapa</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar nova"} etapa</Text>
        </Box>
      </Group>
      <EtapaForm id={id} />
    </Container>
  );
};

export default CadastrarEtapa;
