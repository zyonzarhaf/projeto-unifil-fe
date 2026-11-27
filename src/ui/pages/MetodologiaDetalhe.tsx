import {
  Box,
  Button,
  Container,
  Group,
  Paper,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { NavLink, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { PageLoader } from "@/ui/components/PageLoader";
import { useMetodologia } from "@/ui/hooks/useMetodologia";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import { MetodologiaDetailPresenter } from "@/ui/presenters/MetodologiaDetailPresenter";

// Só leitura: a ordem das etapas é definida no cadastro de etapas
export const MetodologiaDetalhe = () => {
  const trilha = useTrilhaDaSessao("organizacao");
  const { id } = useParams<{ id: string }>();
  const { metodologia, etapas } = useMetodologia({
    id,
    metodologia: { enabled: !!id },
    etapas: {
      enabled: !!id,
      consulta: {
        itensPorPagina: 1000,
        filtros: { metodologiaId: Number(id) },
      },
    },
  });

  if (metodologia.isPending || etapas.isPending) {
    return <PageLoader />;
  }

  const viewModel = MetodologiaDetailPresenter({
    metodologia: metodologia.data?.items[0],
    etapas: etapas.data?.items ?? [],
  });

  const links = [
    ...trilha,
    { url: "/metodologias", label: "Metodologias" },
    { url: `/metodologias/${id}`, label: viewModel.titulo },
  ];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Group justify="space-between" align="end" mb="lg">
        <Box>
          <Title order={3}>{viewModel.titulo}</Title>
          <Text c="dimmed">Etapas desta metodologia, na ordem</Text>
        </Box>
        <Group>
          <Button variant="light" component={NavLink} to="/metodologias">
            Voltar
          </Button>
          <Button component={NavLink} to={`/metodologias/${id}/editar`}>
            Editar
          </Button>
        </Group>
      </Group>

      {viewModel.etapas.length === 0 ? (
        <Text c="dimmed">Nenhuma etapa cadastrada.</Text>
      ) : (
        <Stack gap="sm">
          {viewModel.etapas.map((etapa) => (
            <Paper key={etapa.id} p="sm">
              <Group gap="md" wrap="nowrap">
                <Text fw={700} c="dimmed" w={30}>
                  {etapa.posicao}
                </Text>
                <div>
                  <Text fw={500}>{etapa.descricao}</Text>
                  {etapa.duracao && (
                    <Text size="sm" c="dimmed">
                      {etapa.duracao}
                    </Text>
                  )}
                </div>
              </Group>
            </Paper>
          ))}
        </Stack>
      )}
    </Container>
  );
};
