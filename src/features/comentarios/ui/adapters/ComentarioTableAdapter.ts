import type { Comentario } from "@/domain-model";
import type { Pagination } from "@/types";

type Props = {
  comentarios: Comentario[];
  pagination: Pagination | undefined;
};

const ComentarioTableAdapter = ({ comentarios, pagination }: Props) => ({
  table: comentarios.map((c) => ({
    id: c.id,
    conteudo: c.conteudo.length > 80 ? `${c.conteudo.slice(0, 80)}…` : c.conteudo,
    usuario: `Usuário #${c.userId}`,
    tarefa: `Tarefa #${c.tarefaId}`,
    criadoEm: new Date(c.createdAt).toLocaleString("pt-BR"),
  })),
  pagination,
  selectOptions: {},
});

export default ComentarioTableAdapter;
