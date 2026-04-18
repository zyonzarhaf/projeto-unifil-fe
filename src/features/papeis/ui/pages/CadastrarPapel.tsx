import { Box, Container, Group, Text, Title } from "@mantine/core";
import { useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components";

import PapelForm from "../components/PapelForm";

const CadastrarPapel = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/papeis", label: "Listar Papéis" },
    { url: id ? `/papeis/${id}/editar` : "/papeis/novo", label: id ? "Editar" : "Cadastrar" },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Papel</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar novo"} papel</Text>
        </Box>
      </Group>
      <PapelForm id={id} />
    </Container>
  );
};

export default CadastrarPapel;
