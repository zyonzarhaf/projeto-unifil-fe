import { Badge, Container, Grid, Group, Paper, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { IconChecklist, IconClipboard, IconMessage, IconUsers } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";
import { NavLink } from "react-router";

import { apiClient } from "@/infrastructure";
import { PageLoader } from "@/ui/components";

type Stats = {
  projetos: number;
  tarefas: number;
  tarefas_pendentes: number;
  tarefas_em_andamento: number;
  tarefas_concluidas: number;
  comentarios: number;
  membros: number;
};

type RecentTarefa = {
  id: number;
  titulo: string;
  status: string;
  projeto: string;
  created_at: string;
};

const StatCard = ({ title, value, icon: Icon }: { title: string; value: number; icon: typeof IconClipboard }) => (
  <Paper shadow="sm" p="lg" radius="md" withBorder>
    <Group justify="space-between">
      <div>
        <Text size="xs" c="dimmed" tt="uppercase" fw={700}>{title}</Text>
        <Title order={2} mt={4}>{value}</Title>
      </div>
      <Icon size={32} />
    </Group>
  </Paper>
);

const Dashboard = () => {
  const { data, isPending } = useQuery({
    queryKey: ["dashboard"],
    queryFn: async () => {
      const { data } = await apiClient.get("/dashboard");
      return data as { stats: Stats; recent_tarefas: RecentTarefa[] };
    },
  });

  if (isPending) return <PageLoader />;

  const stats = data?.stats;
  const recentTarefas = data?.recent_tarefas ?? [];

  return (
    <Container fluid>
      <Title order={3} mb="lg">Dashboard</Title>

      <SimpleGrid cols={{ base: 1, sm: 2, lg: 4 }} mb="xl">
        <StatCard title="Projetos" value={stats?.projetos ?? 0} icon={IconClipboard} />
        <StatCard title="Tarefas" value={stats?.tarefas ?? 0} icon={IconChecklist} />
        <StatCard title="Membros" value={stats?.membros ?? 0} icon={IconUsers} />
        <StatCard title="Comentários" value={stats?.comentarios ?? 0} icon={IconMessage} />
      </SimpleGrid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper shadow="sm" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">Tarefas por Status</Title>
            <Stack gap="sm">
              <Group justify="space-between">
                <Text size="sm">Pendente</Text>
                <Badge variant="outline">{stats?.tarefas_pendentes ?? 0}</Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Em Andamento</Text>
                <Badge variant="outline">{stats?.tarefas_em_andamento ?? 0}</Badge>
              </Group>
              <Group justify="space-between">
                <Text size="sm">Concluído</Text>
                <Badge variant="outline">{stats?.tarefas_concluidas ?? 0}</Badge>
              </Group>
            </Stack>
          </Paper>
        </Grid.Col>

        <Grid.Col span={{ base: 12, md: 6 }}>
          <Paper shadow="sm" p="lg" radius="md" withBorder>
            <Title order={4} mb="md">Atividade Recente</Title>
            {recentTarefas.length === 0 ? (
              <Text size="sm" c="dimmed">Nenhuma atividade recente</Text>
            ) : (
              <Stack gap="xs">
                {recentTarefas.map((t) => (
                  <Group key={t.id} justify="space-between" wrap="nowrap">
                    <div style={{ minWidth: 0 }}>
                      <Text
                        size="sm"
                        truncate
                        component={NavLink}
                        to={`/tarefas/${t.id}`}
                        c="var(--mantine-color-text)"
                        style={{ textDecoration: "none" }}
                      >
                        {t.titulo}
                      </Text>
                      <Text size="xs" c="dimmed">{t.projeto}</Text>
                    </div>
                    <Badge size="sm" variant="light" style={{ flexShrink: 0 }}>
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

export default Dashboard;
