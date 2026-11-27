import {
  Button,
  Group,
  Loader,
  NumberInput,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";

import { DateInput } from "@/ui/components/form/DateInput";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useAuth } from "@/ui/context/useAuth";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { useTarefa } from "@/ui/hooks/useTarefa";
import { TarefaFormPresenter } from "@/ui/presenters/TarefaFormPresenter";
import { tarefa as tarefaSchema } from "@/ui/schemas/tarefa";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import type { ResultadoDoFormulario, TarefaDoFormulario } from "./types";

type Opcao = { value: string; label: string };

type Props = {
  id: number | null;
  formulario?: TarefaDoFormulario | undefined;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onCancelar: () => void;
};

const rotulo = (opcoes: Opcao[], valor: string) =>
  opcoes.find((opcao) => opcao.value === valor)?.label ?? null;

type CamposProps = Omit<Props, "id" | "formulario"> & {
  inicial: TarefaDoFormulario;
  // Opções dos valores já escolhidos, que podem não estar na primeira página
  escolhidas: { status: Opcao[]; usuarios: Opcao[]; etapas: Opcao[] };
  metodologiaId: number | undefined;
};

const semRepetir = (escolhidas: Opcao[], opcoes: Opcao[]) => [
  ...escolhidas.filter((e) => !opcoes.some((o) => o.value === e.value)),
  ...opcoes,
];

const Campos = ({
  inicial,
  escolhidas,
  metodologiaId,
  onConfirmar,
  onCancelar,
}: CamposProps) => {
  const [searchStatus, setSearchStatus] = useState("");
  const [searchUsuarios, setSearchUsuarios] = useState("");
  const [searchEtapas, setSearchEtapas] = useState("");

  const { statusListInfinite, usuariosInfinite, etapasInfinite } = useTarefa({
    statusListInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchStatus || undefined } },
    },
    usuariosInfinite: {
      enabled: true,
      consulta: { filtros: { nome: searchUsuarios || undefined } },
    },
    etapasInfinite: {
      enabled: metodologiaId !== undefined,
      consulta: {
        filtros: { descricao: searchEtapas || undefined, metodologiaId },
      },
    },
  });

  const { selectOptions } = TarefaFormPresenter({
    tarefa: undefined,
    status: statusListInfinite.data,
    usuarios: usuariosInfinite.data,
    etapas: etapasInfinite.data,
  });
  const opcoes = {
    status: semRepetir(escolhidas.status, selectOptions.status),
    usuarios: semRepetir(escolhidas.usuarios, selectOptions.usuarios),
    etapas: semRepetir(escolhidas.etapas, selectOptions.etapas),
  };

  const form = useForm({
    initialValues: inicial,
    validate: schemaResolver(tarefaSchema),
    validateInputOnBlur: true,
  });

  const confirmar = form.onSubmit((formulario) =>
    onConfirmar({
      entidade: "tarefa",
      dados: tarefaSchema.parse(formulario),
      formulario,
      resumo: {
        titulo: formulario.titulo,
        statusDescricao: rotulo(opcoes.status, formulario.statusId),
        statusCor: null,
        userName: rotulo(opcoes.usuarios, formulario.usuarioId),
        prioridade: formulario.prioridade || null,
      },
    })
  );

  return (
    <form onSubmit={confirmar}>
      <Stack gap="md">
        <TextInput
          required
          label="Título"
          placeholder="Ex: Implementar login"
          {...form.getInputProps("titulo")}
        />
        <InfiniteSelect
          required
          label="Status"
          placeholder="(Selecione)"
          data={opcoes.status}
          onSearchChange={setSearchStatus}
          infiniteScroll={toInfiniteScroll(statusListInfinite)}
          {...form.getInputProps("statusId")}
        />
        <InfiniteSelect
          required
          label="Responsável"
          placeholder="(Selecione)"
          data={opcoes.usuarios}
          onSearchChange={setSearchUsuarios}
          infiniteScroll={toInfiniteScroll(usuariosInfinite)}
          {...form.getInputProps("usuarioId")}
        />
        <InfiniteSelect
          label="Etapa"
          placeholder="(Selecione)"
          data={opcoes.etapas}
          onSearchChange={setSearchEtapas}
          infiniteScroll={toInfiniteScroll(etapasInfinite)}
          {...form.getInputProps("etapaId")}
        />
        <TextInput
          label="Prioridade"
          placeholder="Ex: Alta"
          maxLength={50}
          {...form.getInputProps("prioridade")}
        />
        <Textarea
          label="Descrição"
          placeholder="Descreva a tarefa..."
          rows={3}
          {...form.getInputProps("descricao")}
        />
        <DateInput
          label="Data de Início"
          {...form.getInputProps("dataInicio")}
        />
        <DateInput label="Data de Fim" {...form.getInputProps("dataFim")} />
        <NumberInput
          label="Horas gastas"
          description="Em horas: 1,5 = 1h30 · 0,25 = 15min"
          placeholder="Ex: 1,5"
          allowNegative={false}
          decimalScale={2}
          decimalSeparator=","
          step={0.25}
          {...form.getInputProps("horasGastas")}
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

// Edição de uma tarefa gravada, de uma criação ainda não salva ou criação nova
export const TarefaDoCanvasForm = ({
  id,
  formulario,
  onConfirmar,
  onCancelar,
}: Props) => {
  const { user } = useAuth();
  // As etapas da tarefa seguem a metodologia do projeto da sessão
  const { projeto } = useProjeto({
    id: user?.projetoId != null ? String(user.projetoId) : undefined,
    projeto: { enabled: user?.projetoId != null },
  });

  const { tarefa } = useTarefa({
    id: id !== null ? String(id) : undefined,
    tarefa: { enabled: id !== null },
  });

  const gravada = tarefa.data?.items[0];

  if (projeto.isPending || (id !== null && !gravada)) {
    return <Loader size="sm" />;
  }

  const { form, selectOptions } = TarefaFormPresenter({
    tarefa: gravada,
    status: [],
    usuarios: [],
    etapas: [],
  });

  return (
    <Campos
      inicial={formulario ?? form}
      escolhidas={selectOptions}
      metodologiaId={projeto.data?.items[0]?.metodologiaId}
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    />
  );
};
