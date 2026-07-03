import type { Etapa, Projeto, Status } from "@/domain-model";
import type { Usuario } from "@/features/usuarios/domain-model";

import type { Tarefa } from "@/domain-model";

type Props = {
  tarefa: Tarefa | undefined;
  projetos: Projeto[];
  status: Status[];
  usuarios: Usuario[];
  etapas: Etapa[];
};

const TarefaFormAdapter = ({ tarefa, projetos, status, usuarios, etapas }: Props) => ({
  form: {
    titulo: tarefa?.titulo ?? "",
    descricao: tarefa?.descricao ?? "",
    projetoId: tarefa?.projetoId != null ? String(tarefa.projetoId) : "",
    statusId: tarefa?.statusId != null ? String(tarefa.statusId) : "",
    usuarioId: tarefa?.usuarioId != null ? String(tarefa.usuarioId) : "",
    etapaId: tarefa?.etapaId != null ? String(tarefa.etapaId) : "",
    dataInicio: tarefa?.dataInicio ?? "",
    dataFim: tarefa?.dataFim ?? "",
  },
  selectOptions: {
    projetos: projetos.map((p) => ({ value: String(p.id), label: p.titulo })),
    status: status.map((s) => ({ value: String(s.id), label: s.descricao })),
    usuarios: usuarios.map((u) => ({
      value: String(u.id),
      label: [u.nome, u.sobrenome].filter(Boolean).join(" ") || u.email || String(u.id),
    })),
    etapas: etapas.map((e) => ({ value: String(e.id), label: e.descricao })),
  },
});

export default TarefaFormAdapter;
