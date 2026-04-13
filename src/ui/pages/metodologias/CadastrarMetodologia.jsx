import {
  Box,
  Container,
  Group,
  Text,
  Title,
} from "@mantine/core";
import { useParams } from "react-router";

import { MetodologiaForm, BreadCrumbs } from "@/ui/components";

const CadastrarMetodologia = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/metodologias", label: "Listar Metodologias" },
    { url: id 
      ? `/metodologias/${id}/editar` 
      : "/metodologias/nova",
      label: id ? "Editar" : "Cadastrar" 
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Metodologia</Title>
          <Text c="dimmed">
            {id ? "Editar" : "Cadastrar nova"} metodologia
          </Text>
        </Box>
      </Group>

      <MetodologiaForm id={id} />
    </Container>
  );
};

export default CadastrarMetodologia;
