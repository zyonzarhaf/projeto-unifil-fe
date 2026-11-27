import { Button, Group, Loader, Stack, TextInput } from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";

import { useMetodologia } from "@/ui/hooks/useMetodologia";
import { usePapel } from "@/ui/hooks/usePapel";
import { useStatus } from "@/ui/hooks/useStatus";
import { metodologia as metodologiaSchema } from "@/ui/schemas/metodologia";
import { papel as papelSchema } from "@/ui/schemas/papel";
import { status as statusSchema } from "@/ui/schemas/status";

import type { ResultadoDoFormulario } from "./types";

// Entidades que só têm descrição
type EntidadeDeDescricao = "metodologia" | "papel" | "status";

type Formulario = { descricao: string };

type Props = {
  entidade: EntidadeDeDescricao;
  id: number | null;
  formulario?: Formulario | undefined;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onCancelar: () => void;
};

const schemas = {
  metodologia: metodologiaSchema,
  papel: papelSchema,
  status: statusSchema,
};

const placeholders: Record<EntidadeDeDescricao, string> = {
  metodologia: "Ex: Scrum",
  papel: "Ex: Desenvolvedor",
  status: "Ex: Em andamento",
};

type CamposProps = Omit<Props, "id" | "formulario"> & { inicial: Formulario };

const Campos = ({
  entidade,
  inicial,
  onConfirmar,
  onCancelar,
}: CamposProps) => {
  const schema = schemas[entidade];
  const form = useForm({
    initialValues: inicial,
    validate: schemaResolver(schema),
    validateInputOnBlur: true,
  });

  const confirmar = form.onSubmit((formulario) => {
    const dados = schema.parse(formulario);

    onConfirmar({
      entidade,
      dados,
      formulario,
      resumo: { titulo: dados.descricao, detalhe: null },
    });
  });

  return (
    <form onSubmit={confirmar}>
      <Stack gap="md">
        <TextInput
          required
          label="Descrição"
          placeholder={placeholders[entidade]}
          maxLength={100}
          {...form.getInputProps("descricao")}
        />
        <Group justify="flex-end" mt="md">
          <Button variant="light" onClick={onCancelar}>
            Cancelar
          </Button>
          <Button type="submit">Aplicar no canvas</Button>
        </Group>
      </Stack>
    </form>
  );
};

// Metodologia, papel ou status: gravado, criação ainda não salva ou novo
export const DescricaoDoCanvasForm = ({
  entidade,
  id,
  formulario,
  onConfirmar,
  onCancelar,
}: Props) => {
  const buscaGravada = id !== null && !formulario;
  const idDaRota = id !== null ? String(id) : undefined;

  const { metodologia } = useMetodologia({
    id: idDaRota,
    metodologia: { enabled: buscaGravada && entidade === "metodologia" },
  });
  const { papel } = usePapel({
    id: idDaRota,
    papel: { enabled: buscaGravada && entidade === "papel" },
  });
  const { status } = useStatus({
    id: idDaRota,
    status: { enabled: buscaGravada && entidade === "status" },
  });

  const gravada = {
    metodologia: metodologia.data?.items[0],
    papel: papel.data?.items[0],
    status: status.data?.items[0],
  }[entidade];

  if (buscaGravada && !gravada) return <Loader size="sm" />;

  return (
    <Campos
      // Trocar de entidade recomeça o formulário
      key={entidade}
      entidade={entidade}
      inicial={formulario ?? { descricao: gravada?.descricao ?? "" }}
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    />
  );
};
