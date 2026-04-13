import {
  Box,
  Container,
  Group,
  Text,
  Title,
} from "@mantine/core";
import { useParams } from "react-router";

import { StatusForm, BreadCrumbs } from "@/ui/components";

const CadastrarStatus = () => {
  const { id } = useParams();

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/status", label: "Listar Status" },
    { url: id 
      ? `/status/${id}/editar` 
      : "/status/novo",
      label: id ? "Editar" : "Cadastrar" 
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Status</Title>
          <Text c="dimmed">
            {id ? "Editar" : "Cadastrar novo"} status
          </Text>
        </Box>
      </Group>

      <StatusForm id={id} />
    </Container>
  );
};

export default CadastrarStatus;
