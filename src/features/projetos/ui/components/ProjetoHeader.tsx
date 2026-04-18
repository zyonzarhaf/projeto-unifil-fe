import { Badge, Group, Stack, Text, Title } from "@mantine/core";

type Props = {
  titulo: string;
  descricao: string | null;
  status?: { descricao: string } | undefined;
  metodologia?: string | undefined;
  dataInicio: string | null;
  dataFim: string | null;
  dataVencimento: string | null;
};

const ProjetoHeader = ({ titulo, descricao, status, metodologia, dataInicio, dataFim, dataVencimento }: Props) => (
  <Stack gap="xs" mb="lg">
    <Group>
      <Title order={3}>{titulo}</Title>
      {status && <Badge variant="light">{status.descricao}</Badge>}
    </Group>
    {descricao && <Text c="dimmed">{descricao}</Text>}
    <Group gap="lg">
      {metodologia && <Text size="sm">Metodologia: {metodologia}</Text>}
      {dataInicio && <Text size="sm">Início: {dataInicio}</Text>}
      {dataFim && <Text size="sm">Fim: {dataFim}</Text>}
      {dataVencimento && <Text size="sm">Vencimento: {dataVencimento}</Text>}
    </Group>
  </Stack>
);

export default ProjetoHeader;
