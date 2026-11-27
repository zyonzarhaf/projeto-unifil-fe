import {
  Anchor,
  Badge,
  Box,
  Container,
  Grid,
  Group,
  Paper,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import {
  IconChecklist,
  IconClipboard,
  IconMessage,
  IconUsers,
} from "@tabler/icons-react";
import { NavLink } from "react-router";

import { PageLoader } from "@/ui/components/PageLoader";
import { useDashboard } from "@/ui/hooks/useDashboard";

const StatCard = ({
  title,
  value,
  icon: Icon,
}: {
  title: string;
  value: number;
  icon: typeof IconClipboard;
}) => (
  <Paper p="lg">
    <Group justify="space-between">
      <div>
        <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
          {title}
        </Text>
        <Title order={2} mt={4}>
          {value}
        </Title>
      </div>
      <Icon size={32} />
    </Group>
  </Paper>
);

export const Dashboard = () => {
  const { dashboard } = useDashboard();

  if (dashboard.isPending) return <PageLoader />;

  const estatisticas = dashboard.data?.estatisticas;
  const tarefasRecentes = dashboard.data?.tarefasRecentes ?? [];

  return (
    <Container fluid>
      <Title order={3} mb="lg">
        Dashboard
      </Title>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="xl">
        <StatCard
          title="Projetos"
          value={estatisticas?.projetos ?? 0}
          icon={IconClipboard}
        />
        <StatCard
          title="Tarefas"
          value={estatisticas?.tarefas ?? 0}
          icon={IconChecklist}
        />
        <StatCard
          title="Membros"
          value={estatisticas?.membros ?? 0}
          icon={IconUsers}
        />
        <StatCard
          title="Comentários"
          value={estatisticas?.comentarios ?? 0}
          icon={IconMessage}
        />
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper p="lg">
            <Title order={4} mb="md">
              Tarefas por Status
            </Title>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm">Pendente</Text>
                <Badge variant="outline">
                  {estatisticas?.tarefasPendentes ?? 0}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Em Andamento</Text>
                <Badge variant="outline">
                  {estatisticas?.tarefasEmAndamento ?? 0}
                </Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Concluído</Text>
                <Badge variant="outline">
                  {estatisticas?.tarefasConcluidas ?? 0}
                </Badge>
              </Group>
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper p="lg">
            <Title order={4} mb="md">
              Atividade Recente
            </Title>
            {tarefasRecentes.length === 0 ? (
              <Text size="sm" c="dimmed">
                Nenhuma atividade recente
              </Text>
            ) : (
              <Stack gap="xs">
                {tarefasRecentes.map((t) => (
                  <Group key={t.id} justify="space-between" wrap="nowrap">
                    <Box miw={0}>
                      <Anchor
                        component={NavLink}
                        to={`/tarefas/${t.id}`}
                        size="sm"
                        c="var(--app-text)"
                        underline="never"
                        truncate
                      >
                        {t.titulo}
                      </Anchor>
                      <Text size="xs" c="dimmed">
                        {t.projeto}
                      </Text>
                    </Box>
                    <Badge size="sm" variant="light" flex="0 0 auto">
                      {t.status}
                    </Badge>
                  </Group>
                ))}
              </Stack>
            )}
          </Paper>
        </Grid.Col>
      </Grid>
    </Container>
  );
};
