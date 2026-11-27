import { Button, Container, Group } from "@mantine/core";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { PageLoader } from "@/ui/components/PageLoader";
import { useInicio } from "@/ui/hooks/useInicio";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { ProjetoDetailPresenter } from "@/ui/presenters/ProjetoDetailPresenter";

import { ProjetoHeader } from "../components/ProjetoHeader";

// Tela da administração de projetos: independe do projeto da sessão, por isso
// não mostra tarefas, que a API sempre filtra pelo projeto da sessão
export const ProjetoDetalhe = () => {
  const inicio = useInicio();
  const { id } = useParams<{ id: string }>();
  const { projeto: projetoQuery } = useProjeto({
    id,
    projeto: { enabled: !!id },
  });

  const projeto = ProjetoDetailPresenter({
    projeto: projetoQuery.data?.items[0],
  });

  if (projetoQuery.isPending) return <PageLoader />;

  const links = [
    inicio,
    { url: "/projetos", label: "Projetos" },
    { url: `/projetos/${id}`, label: projeto?.titulo ?? "Detalhe" },
  ];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" mb="lg">
        <Button variant="light" component={NavLink} to="/projetos">
          Voltar
        </Button>
        <Button component={NavLink} to={`/projetos/${id}/editar`}>
          Editar
        </Button>
      </Group>

      {projeto && (
        <ProjetoHeader
          titulo={projeto.titulo}
          descricao={projeto.descricao}
          status={projeto.statusDescricao ?? undefined}
          metodologia={projeto.metodologiaDescricao ?? undefined}
          dataInicio={projeto.dataInicio}
          dataFim={projeto.dataFim}
          dataVencimento={projeto.dataVencimento}
        />
      )}
    </Container>
  );
};
