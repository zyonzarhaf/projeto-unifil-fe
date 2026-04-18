import type { MetodologiaResponseDto } from "./MetodologiaResponseDto";
import type { StatusResponseDto } from "./StatusResponseDto";
import type { TarefaResponseDto } from "./TarefaResponseDto";

export type ProjetoResponseDto = {
  id: number;
  metodologia_id: number;
  status_id: number;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
  tarefas_count?: number;
  metodologia?: MetodologiaResponseDto;
  status?: StatusResponseDto;
  tarefas?: TarefaResponseDto[];
  usuarios?: { id: number; nome: string | null; sobrenome: string | null; usuario: string | null; email: string | null }[];
};
