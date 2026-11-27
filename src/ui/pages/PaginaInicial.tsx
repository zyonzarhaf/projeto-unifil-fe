import {
  Anchor,
  Box,
  Button,
  Container,
  Group,
  Paper,
  SegmentedControl,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconChecklist,
  IconCircleCheck,
  IconClock,
  IconHourglass,
  IconMessage,
  IconPlayerPlay,
  IconPlus,
  IconUsers,
} from "@tabler/icons-react";
import { ReactFlowProvider } from "@xyflow/react";
import { useState } from "react";
import { NavLink } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { CanvasEditor } from "@/ui/components/canvas/CanvasEditor";
import { PageLoader } from "@/ui/components/PageLoader";
import { TarefaTable } from "@/ui/components/TarefaTable";
import { useAuth } from "@/ui/context/useAuth";
import { useDashboard } from "@/ui/hooks/useDashboard";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { useTrilhaDaSessao } from "@/ui/hooks/useTrilhaDaSessao";
import {
  PaginaInicialPresenter,
  type PaginaInicialViewModel,
} from "@/ui/presenters/PaginaInicialPresenter";

const icones: Record<
  PaginaInicialViewModel["indicadores"][number]["id"],
  typeof IconChecklist
> = {
  tarefas: IconChecklist,
  tarefasPendentes: IconClock,
  tarefasEmAndamento: IconPlayerPlay,
  tarefasConcluidas: IconCircleCheck,
  horasGastas: IconHourglass,
  membros: IconUsers,
  comentarios: IconMessage,
};

type Escopo = "todas" | "minhas";

const Indicador = ({
  id,
  titulo,
  valor,
}: PaginaInicialViewModel["indicadores"][number]) => {
  const Icone = icones[id];

  return (
    <Paper p="lg">
      <Group justify="space-between" wrap="nowrap">
        <div>
          <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
            {titulo}
          </Text>
          <Title order={2} mt={4}>
            {valor}
          </Title>
        </div>
        <Icone size={32} />
      </Group>
    </Paper>
  );
};

// Indicadores, tarefas e canvas do projeto da sessão
export const PaginaInicial = () => {
  const { user } = useAuth();
  const { can } = usePermissions();
  const { dashboard } = useDashboard();
  const trilha = useTrilhaDaSessao("projeto");
  const [escopo, setEscopo] = useState<Escopo>("todas");

  if (dashboard.isPending) return <PageLoader />;

  const viewModel = PaginaInicialPresenter({ dashboard: dashboard.data });

  const links = [...trilha, { url: "/inicio", label: "Página Inicial" }];

  return (
    <Container fluid>
      <BreadCrumbs links={links} />
      <Stack gap="xl">
        <SimpleGrid cols={{ base: 1, xs: 2, sm: 4, xl: 7 }}>
          {viewModel.indicadores.map((indicador) => (
            <Indicador key={indicador.id} {...indicador} />
          ))}
        </SimpleGrid>

        <Box>
          <Group justify="space-between" align="end" wrap="wrap" mb="md">
            <Box>
              <Title order={3}>Tarefas</Title>
              <Text c="dimmed">
                {escopo === "todas"
                  ? "Visão geral de todas as tarefas do "
                  : "Visão geral das suas tarefas no "}
                <Anchor component={NavLink} to="/sessao/projeto" inherit>
                  projeto atual
                </Anchor>
              </Text>
            </Box>
            <Group gap="sm" wrap="wrap">
              <SegmentedControl
                value={escopo}
                onChange={(valor) => setEscopo(valor as Escopo)}
                data={[
                  { value: "todas", label: "Todas" },
                  { value: "minhas", label: "Minhas" },
                ]}
              />
              <Button
                leftSection={<IconPlus />}
                component={NavLink}
                to="/tarefas/nova"
              >
                Cadastrar
              </Button>
            </Group>
          </Group>
          <TarefaTable usuarioId={escopo === "minhas" ? user?.id : undefined} />
        </Box>

        {can("projetos.visualizar") && (
          <Box>
            <Title order={3} mb="md">
              Canvas
            </Title>
            <ReactFlowProvider>
              <CanvasEditor />
            </ReactFlowProvider>
          </Box>
        )}
      </Stack>
    </Container>
  );
};
