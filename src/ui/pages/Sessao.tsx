import { Button, Center, Container, Paper, Text, Title } from "@mantine/core";
import {
  IconArrowRight,
  IconBuilding,
  IconFolderOpen,
} from "@tabler/icons-react";
import type { ReactNode } from "react";
import { Link } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { NoData } from "@/ui/components/NoData";
import { PageLoader } from "@/ui/components/PageLoader";
import { SelectableList } from "@/ui/components/SelectableList";
import { ServerError } from "@/ui/components/ServerError";
import { useAuth } from "@/ui/context/useAuth";
import { useSessao } from "@/ui/hooks/useSessao";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";

type SelecaoProps = {
  titulo: string;
  descricao: string;
  lista: {
    isPending: boolean;
    isError: boolean;
    vazia: boolean;
    refetch: () => void;
  };
  vazia: { titulo: string; mensagem: string };
  continuar: { para: string; desabilitado: boolean };
  // Passos de seleção até esta; a própria seleção é o último
  trilha: { url: string; label: string }[];
  children: ReactNode;
};

const Selecao = ({
  titulo,
  descricao,
  lista,
  vazia,
  continuar,
  trilha,
  children,
}: SelecaoProps) => {
  if (lista.isPending) {
    return <PageLoader message="Carregando..." />;
  }

  if (lista.isError) {
    return <ServerError onRetry={lista.refetch} />;
  }

  if (lista.vazia) {
    return (
      <NoData
        title={vazia.titulo}
        message={vazia.mensagem}
        onRetry={lista.refetch}
      />
    );
  }

  return (
    <Container fluid>
      <BreadCrumbs links={trilha} />
      <Paper mb="lg" p="lg">
        <Title order={3}>{titulo}</Title>
        <Text c="dimmed">{descricao}</Text>
      </Paper>

      {children}

      <Center mt="md">
        <Button
          component={Link}
          disabled={continuar.desabilitado}
          leftSection={<IconArrowRight />}
          to={continuar.para}
        >
          Continuar
        </Button>
      </Center>
    </Container>
  );
};

export const Organizacao = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const { user } = useAuth();
  const { organizacoes, updateOrganizacaoMutation } = useSessao({
    organizacoes: { enabled: true },
  });

  const currentOrganizacaoId = user?.organizacaoId ?? undefined;
  const organizacoesList = organizacoes.data?.items ?? [];

  const itens = organizacoesList.map((organizacao) => ({
    id: organizacao.id,
    title: organizacao.nome,
    description: organizacao.papel,
  }));

  return (
    <Selecao
      trilha={trilha}
      titulo="Selecionar Organização"
      descricao="Escolha a organização na qual você deseja trabalhar"
      lista={{
        isPending: organizacoes.isPending,
        isError: organizacoes.isError,
        vazia: !organizacoesList.length,
        refetch: () => organizacoes.refetch(),
      }}
      vazia={{
        titulo: "Nenhuma organização encontrada",
        mensagem: "Você não possui acesso a nenhuma organização",
      }}
      continuar={{
        para: "/sessao/projeto",
        desabilitado: !currentOrganizacaoId,
      }}
    >
      <SelectableList
        items={itens}
        currentId={currentOrganizacaoId}
        onSelect={(id) => updateOrganizacaoMutation.mutate(id)}
        icon={IconBuilding}
      />
    </Selecao>
  );
};

export const Projeto = () => {
  const { user } = useAuth();
  const { projetos, updateProjetoMutation } = useSessao({
    projetos: { enabled: true },
  });

  const trilha = useTrilhaDaSessao("projeto");
  const currentProjetoId = user?.projetoId ?? undefined;
  const projetosList = projetos.data?.items ?? [];

  const itens = projetosList.map((projeto) => ({
    id: projeto.id,
    title: projeto.titulo,
  }));

  return (
    <Selecao
      trilha={trilha}
      titulo="Selecionar Projeto"
      descricao="Escolha o projeto no qual você deseja trabalhar"
      lista={{
        isPending: projetos.isPending,
        isError: projetos.isError,
        vazia: !projetosList.length,
        refetch: () => projetos.refetch(),
      }}
      vazia={{
        titulo: "Nenhum projeto encontrado",
        mensagem: "Não há projetos cadastrados ou você ainda não possui acesso",
      }}
      continuar={{ para: "/inicio", desabilitado: !currentProjetoId }}
    >
      <SelectableList
        items={itens}
        currentId={currentProjetoId}
        onSelect={(id) => updateProjetoMutation.mutate(id)}
        icon={IconFolderOpen}
      />
    </Selecao>
  );
};
