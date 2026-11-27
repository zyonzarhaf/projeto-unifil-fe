import {
  Button,
  Group,
  Loader,
  Stack,
  TextInput,
  Textarea,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";

import { DateInput } from "@/ui/components/form/DateInput";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { ProjetoFormPresenter } from "@/ui/presenters/ProjetoFormPresenter";
import { projeto as projetoSchema } from "@/ui/schemas/projeto";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import type { FormularioPorEntidade, ResultadoDoFormulario } from "./types";

type Opcao = { value: string; label: string };
type Formulario = FormularioPorEntidade["projeto"];

type Props = {
  id: number | null;
  formulario?: Formulario | undefined;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onCancelar: () => void;
};

type CamposProps = Omit<Props, "id" | "formulario"> & {
  inicial: Formulario;
  // Opções dos valores já escolhidos, que podem não estar na primeira página
  escolhidas: { metodologias: Opcao[]; status: Opcao[] };
};

const semRepetir = (escolhidas: Opcao[], opcoes: Opcao[]) => [
  ...escolhidas.filter((e) => !opcoes.some((o) => o.value === e.value)),
  ...opcoes,
];

const Campos = ({
  inicial,
  escolhidas,
  onConfirmar,
  onCancelar,
}: CamposProps) => {
  const [searchMetodologias, setSearchMetodologias] = useState("");
  const [searchStatus, setSearchStatus] = useState("");

  const { metodologiasInfinite, statusListInfinite } = useProjeto({
    metodologiasInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchMetodologias || undefined } },
    },
    statusListInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchStatus || undefined } },
    },
  });

  const { selectOptions } = ProjetoFormPresenter({
    projeto: undefined,
    metodologias: metodologiasInfinite.data,
    status: statusListInfinite.data,
  });
  const opcoes = {
    metodologias: semRepetir(
      escolhidas.metodologias,
      selectOptions.metodologias
    ),
    status: semRepetir(escolhidas.status, selectOptions.status),
  };

  const form = useForm({
    initialValues: inicial,
    validate: schemaResolver(projetoSchema),
    validateInputOnBlur: true,
  });

  const confirmar = form.onSubmit((formulario) => {
    const dados = projetoSchema.parse(formulario);

    onConfirmar({
      entidade: "projeto",
      dados,
      formulario,
      resumo: {
        titulo: dados.titulo,
        detalhe:
          opcoes.status.find((o) => o.value === formulario.statusId)?.label ??
          null,
      },
    });
  });

  return (
    <form onSubmit={confirmar}>
      <Stack gap="md">
        <TextInput
          required
          label="Nome do Projeto"
          placeholder="Ex: Sistema de Gestão"
          maxLength={255}
          {...form.getInputProps("titulo")}
        />
        <InfiniteSelect
          required
          label="Metodologia"
          placeholder="(Selecione)"
          data={opcoes.metodologias}
          onSearchChange={setSearchMetodologias}
          infiniteScroll={toInfiniteScroll(metodologiasInfinite)}
          {...form.getInputProps("metodologiaId")}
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
        <Textarea
          label="Descrição"
          placeholder="Descreva o projeto..."
          rows={3}
          {...form.getInputProps("descricao")}
        />
        <DateInput
          label="Data de Início"
          {...form.getInputProps("dataInicio")}
        />
        <DateInput label="Data de Fim" {...form.getInputProps("dataFim")} />
        <DateInput
          label="Data de Vencimento"
          {...form.getInputProps("dataVencimento")}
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

// Edição de um projeto gravado, de uma criação ainda não salva ou criação nova
export const ProjetoDoCanvasForm = ({
  id,
  formulario,
  onConfirmar,
  onCancelar,
}: Props) => {
  const { projeto } = useProjeto({
    id: id !== null ? String(id) : undefined,
    projeto: { enabled: id !== null },
  });

  const gravado = projeto.data?.items[0];

  if (id !== null && !gravado) return <Loader size="sm" />;

  const { form } = ProjetoFormPresenter({
    projeto: gravado,
    metodologias: [],
    status: [],
  });

  const escolhidas = {
    metodologias: gravado
      ? [
          {
            value: String(gravado.metodologiaId),
            label:
              gravado.metodologiaDescricao ??
              `Metodologia #${gravado.metodologiaId}`,
          },
        ]
      : [],
    status: gravado
      ? [
          {
            value: String(gravado.statusId),
            label: gravado.statusDescricao ?? `Status #${gravado.statusId}`,
          },
        ]
      : [],
  };

  return (
    <Campos
      inicial={formulario ?? form}
      escolhidas={escolhidas}
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    />
  );
};
