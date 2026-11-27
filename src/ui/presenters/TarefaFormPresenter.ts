import type {
  EtapaOutputDto,
  StatusOutputDto,
  TarefaOutputDto,
  UsuarioOutputDto,
} from "@/core/application-services/types";

type Props = {
  tarefa: TarefaOutputDto | undefined;
  status: StatusOutputDto[];
  usuarios: UsuarioOutputDto[];
  etapas: EtapaOutputDto[];
};

export const TarefaFormPresenter = ({
  tarefa,
  status,
  usuarios,
  etapas,
}: Props) => {
  const usuarioOptions = usuarios.map((u) => ({
    value: String(u.id),
    label:
      [u.nome, u.sobrenome].filter(Boolean).join(" ") ||
      u.email ||
      String(u.id),
  }));

  // Ensure the currently assigned usuario is always in the options
  if (tarefa?.usuarioId != null) {
    const exists = usuarioOptions.some(
      (o) => o.value === String(tarefa.usuarioId)
    );
    if (!exists) {
      usuarioOptions.unshift({
        value: String(tarefa.usuarioId),
        label: tarefa.usuarioNome ?? `Usuário #${tarefa.usuarioId}`,
      });
    }
  }

  const statusOptions = status.map((s) => ({
    value: String(s.id),
    label: s.descricao,
  }));

  if (tarefa?.statusId != null) {
    const exists = statusOptions.some(
      (o) => o.value === String(tarefa.statusId)
    );
    if (!exists) {
      statusOptions.unshift({
        value: String(tarefa.statusId),
        label: tarefa.statusDescricao ?? `Status #${tarefa.statusId}`,
      });
    }
  }

  const etapaOptions = etapas.map((e) => ({
    value: String(e.id),
    label: e.descricao,
  }));

  if (tarefa?.etapaId != null) {
    const exists = etapaOptions.some((o) => o.value === String(tarefa.etapaId));
    if (!exists) {
      etapaOptions.unshift({
        value: String(tarefa.etapaId),
        label: tarefa.etapaDescricao ?? `Etapa #${tarefa.etapaId}`,
      });
    }
  }

  return {
    form: {
      titulo: tarefa?.titulo ?? "",
      descricao: tarefa?.descricao ?? "",
      statusId: tarefa?.statusId != null ? String(tarefa.statusId) : "",
      usuarioId: tarefa?.usuarioId != null ? String(tarefa.usuarioId) : "",
      etapaId: tarefa?.etapaId != null ? String(tarefa.etapaId) : "",
      dataInicio: tarefa?.dataInicio ?? "",
      dataFim: tarefa?.dataFim ?? "",
      prioridade: tarefa?.prioridade ?? "",
      horasGastas: tarefa?.horasGastas ?? ("" as number | ""),
    },
    selectOptions: {
      status: statusOptions,
      usuarios: usuarioOptions,
      etapas: etapaOptions,
    },
  };
};

export type TarefaFormViewModel = ReturnType<typeof TarefaFormPresenter>;
