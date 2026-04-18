import { Box, Container, Group, Text, Title } from "@mantine/core";
import { useParams, useSearchParams } from "react-router";

import { BreadCrumbs } from "@/ui/components";

import TarefaForm from "../components/TarefaForm";

const CadastrarTarefa = () => {
  const { id } = useParams();
  const [searchParams] = useSearchParams();
  const defaultProjetoId = searchParams.get("projetoId") ?? undefined;

  const links = [
    { url: "/dashboard", label: "Dashboard" },
    { url: "/tarefas", label: "Tarefas" },
    { url: id ? `/tarefas/${id}/editar` : "/tarefas/nova", label: id ? "Editar" : "Cadastrar" },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Tarefa</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar nova"} tarefa</Text>
        </Box>
      </Group>
      <TarefaForm id={id} defaultProjetoId={defaultProjetoId} />
    </Container>
  );
};

export default CadastrarTarefa;
