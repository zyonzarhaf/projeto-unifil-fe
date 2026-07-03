import type { TenantUsuario } from "@/application-services/TenantUsuarioRepository";
import type { Projeto, Status, Tarefa } from "@/domain-model";
import { isoDateStringToLocalDateString } from "@/ui/utils/formatters";

type Props = {
  tarefa: Tarefa | undefined;
  projetos: Projeto[];
  status: Status[];
  usuarios: TenantUsuario[];
};

const TarefaFormAdapter = ({ tarefa, projetos, status, usuarios }: Props) => ({
  form: {
    titulo: tarefa?.titulo ?? "",
    descricao: tarefa?.descricao ?? "",
    projetoId: tarefa?.projetoId != null ? String(tarefa.projetoId) : "",
    statusId: tarefa?.statusId != null ? String(tarefa.statusId) : "",
    usuarioId: tarefa?.userId != null ? String(tarefa.userId) : "",
    etapaId: tarefa?.etapaId != null ? String(tarefa.etapaId) : "",
    dataInicio: tarefa?.dataInicio ? isoDateStringToLocalDateString(tarefa.dataInicio, "yyyy-MM-dd") : "",
    dataFim: tarefa?.dataFim ? isoDateStringToLocalDateString(tarefa.dataFim, "yyyy-MM-dd") : "",
    dataVencimento: tarefa?.dataVencimento ? isoDateStringToLocalDateString(tarefa.dataVencimento, "yyyy-MM-dd") : "",
  },
  selectOptions: {
    projetos: projetos.map((p) => ({ value: String(p.id), label: p.titulo })),
    status: status.map((s) => ({ value: String(s.id), label: s.descricao })),
    usuarios: usuarios.map((u) => ({
      value: String(u.id),
      label: [u.nome, u.sobrenome].filter(Boolean).join(" ") || u.email || String(u.id),
    })),
  },
});

export default TarefaFormAdapter;
