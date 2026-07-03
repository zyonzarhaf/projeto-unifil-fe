import { Button, Center, Container, Paper, Text, Title } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router";

import { NoData, PageLoader, ServerError } from "@/ui/components";
import { useAuth } from "@/ui/context";

import { ProjetoCtxList } from "../components";
import { useProjetoCtxService } from "../hooks";

const SelecionarProjeto = () => {
  const auth = useAuth();

  const { projetosCtx, projetoCtxMutation } = useProjetoCtxService({
    projetosCtx: { enabled: true },
  });

  const currentProjetoId = auth.data?.items[0]?.projetoId ?? undefined;
  const projetosList = projetosCtx.data?.items ?? [];

  if (projetosCtx.isPending) {
    return <PageLoader message="Carregando..." />;
  }

  if (projetosCtx.isError) {
    return <ServerError onRetry={() => projetosCtx.refetch()} />;
  }

  if (!projetosList.length) {
    return (
      <NoData
        title="Nenhum projeto encontrado"
        message="Não há projetos cadastrados ou você ainda não possui acesso"
        onRetry={() => projetosCtx.refetch()}
      />
    );
  }

  return (
    <Container fluid>
      <Paper shadow="sm" mb="lg" p="lg" radius="md">
        <Title order={3}>Selecionar Projeto</Title>
        <Text c="dimmed">Escolha o projeto no qual você deseja trabalhar</Text>
      </Paper>

      <ProjetoCtxList
        projetos={projetosList}
        currentProjetoId={currentProjetoId}
        onSelect={(id) => projetoCtxMutation.mutate(id)}
      />

      <Center mt="md">
        <Button
          component={Link}
          disabled={!currentProjetoId}
          leftSection={<IconArrowRight />}
          to="/dashboard"
        >
          Continuar
        </Button>
      </Center>
    </Container>
  );
};

export default SelecionarProjeto;
