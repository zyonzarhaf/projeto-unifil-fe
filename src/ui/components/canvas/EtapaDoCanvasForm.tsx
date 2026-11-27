import {
  Button,
  Group,
  Loader,
  NumberInput,
  Stack,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useState } from "react";

import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useAuth } from "@/ui/context/useAuth";
import { useEtapa } from "@/ui/hooks/useEtapa";
import { useProjeto } from "@/ui/hooks/useProjeto";
import { EtapaFormPresenter } from "@/ui/presenters/EtapaFormPresenter";
import { etapa as etapaSchema } from "@/ui/schemas/etapa";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import type { EtapaDoFormulario, ResultadoDoFormulario } from "./types";

type Opcao = { value: string; label: string };

type Props = {
  id: number | null;
  formulario?: EtapaDoFormulario | undefined;
  ordem?: number | null | undefined;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onCancelar: () => void;
};

type CamposProps = Omit<Props, "id" | "formulario" | "ordem"> & {
  inicial: EtapaDoFormulario;
  ordem: number | null;
  escolhidas: Opcao[];
};

const Campos = ({
  inicial,
  ordem,
  escolhidas,
  onConfirmar,
  onCancelar,
}: CamposProps) => {
  const [searchMetodologias, setSearchMetodologias] = useState("");

  const { metodologiasInfinite } = useEtapa({
    metodologiasInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchMetodologias || undefined } },
    },
  });

  const { selectOptions } = EtapaFormPresenter({
    etapa: undefined,
    metodologias: metodologiasInfinite.data,
  });
  const metodologias = [
    ...escolhidas.filter(
      (e) => !selectOptions.metodologias.some((o) => o.value === e.value)
    ),
    ...selectOptions.metodologias,
  ];

  const form = useForm({
    initialValues: inicial,
    validate: schemaResolver(etapaSchema),
    validateInputOnBlur: true,
  });

  const confirmar = form.onSubmit((formulario) => {
    const dados = { ...etapaSchema.parse(formulario), ordem };

    onConfirmar({
      entidade: "etapa",
      dados,
      formulario,
      resumo: {
        descricao: dados.descricao,
        ordem: dados.ordem,
        duracao: dados.duracao,
      },
    });
  });

  return (
    <form onSubmit={confirmar}>
      <Stack gap="md">
        <TextInput
          required
          label="Descrição"
          placeholder="Ex: Sprint Planning"
          {...form.getInputProps("descricao")}
        />
        <InfiniteSelect
          required
          label="Metodologia"
          placeholder="(Selecione)"
          data={metodologias}
          onSearchChange={setSearchMetodologias}
          infiniteScroll={toInfiniteScroll(metodologiasInfinite)}
          {...form.getInputProps("metodologiaId")}
        />
        <NumberInput
          label="Duração (dias)"
          placeholder="Ex: 14"
          allowNegative={false}
          {...form.getInputProps("duracao")}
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

// A nova etapa entra no fim da metodologia; a ordem se ajusta no cadastro de
// etapas
export const EtapaDoCanvasForm = ({
  id,
  formulario,
  ordem,
  onConfirmar,
  onCancelar,
}: Props) => {
  const { user } = useAuth();
  // Sugere a metodologia do projeto da sessão
  const { projeto } = useProjeto({
    id: user?.projetoId != null ? String(user.projetoId) : undefined,
    projeto: { enabled: user?.projetoId != null && id === null },
  });

  const { etapa } = useEtapa({
    id: id !== null ? String(id) : undefined,
    etapa: { enabled: id !== null },
  });

  const gravada = etapa.data?.items[0];

  if (id === null ? projeto.isPending : !gravada) {
    return <Loader size="sm" />;
  }

  const doProjeto = projeto.data?.items[0];
  const { form } = EtapaFormPresenter({ etapa: gravada, metodologias: [] });

  const escolhidas: Opcao[] = gravada
    ? [
        {
          value: String(gravada.metodologiaId),
          label:
            gravada.metodologiaDescricao ??
            `Metodologia #${gravada.metodologiaId}`,
        },
      ]
    : doProjeto
      ? [
          {
            value: String(doProjeto.metodologiaId),
            label:
              doProjeto.metodologiaDescricao ??
              `Metodologia #${doProjeto.metodologiaId}`,
          },
        ]
      : [];

  const inicial = formulario ?? {
    ...form,
    metodologiaId:
      form.metodologiaId || (doProjeto ? String(doProjeto.metodologiaId) : ""),
  };

  return (
    <Campos
      inicial={inicial}
      ordem={ordem !== undefined ? ordem : (gravada?.ordem ?? null)}
      escolhidas={escolhidas}
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    />
  );
};
