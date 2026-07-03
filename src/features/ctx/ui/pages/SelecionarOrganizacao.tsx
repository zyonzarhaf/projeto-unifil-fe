import { Button, Center, Container, Paper, Text, Title } from "@mantine/core";
import { IconArrowRight } from "@tabler/icons-react";
import { Link } from "react-router";

import { NoData, PageLoader, ServerError } from "@/ui/components";
import { useAuth } from "@/ui/context";

import { OrganizacaoCtxList } from "../components";
import { useOrganizacaoCtxService } from "../hooks";

const SelecionarOrganizacao = () => {
  const auth = useAuth();

  const { organizacoesCtx, organizacaoCtxMutation } = useOrganizacaoCtxService({
    organizacoesCtx: { enabled: true },
  });

  const currentOrganizacaoId = auth.data?.items[0]?.organizacaoId ?? undefined;
  const organizacoesList = organizacoesCtx.data?.items ?? [];

  if (organizacoesCtx.isPending) {
    return <PageLoader message="Carregando..." />;
  }

  if (organizacoesCtx.isError) {
    return <ServerError onRetry={() => organizacoesCtx.refetch()} />;
  }

  if (!organizacoesList.length) {
    return (
      <NoData
        title="Nenhuma organização encontrada"
        message="Você não possui acesso a nenhuma organização"
        onRetry={() => organizacoesCtx.refetch()}
      />
    );
  }

  return (
    <Container fluid>
      <Paper shadow="sm" mb="lg" p="lg" radius="md">
        <Title order={3}>Selecionar Organização</Title>
        <Text c="dimmed">Escolha a organização na qual você deseja trabalhar</Text>
      </Paper>

      <OrganizacaoCtxList
        organizacoes={organizacoesList}
        currentOrganizacaoId={currentOrganizacaoId}
        onSelect={(id) => organizacaoCtxMutation.mutate(id)}
      />

      <Center mt="md">
        <Button
          component={Link}
          disabled={!currentOrganizacaoId}
          leftSection={<IconArrowRight />}
          to="/projetos"
        >
          Continuar
        </Button>
      </Center>
    </Container>
  );
};

export default SelecionarOrganizacao;
