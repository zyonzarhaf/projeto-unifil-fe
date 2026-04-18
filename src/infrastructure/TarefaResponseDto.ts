import type { ComentarioResponseDto } from "./ComentarioResponseDto";
import type { EtapaResponseDto } from "./EtapaResponseDto";
import type { ProjetoResponseDto } from "./ProjetoResponseDto";
import type { StatusResponseDto } from "./StatusResponseDto";
import type { UsuarioResponseDto } from "./UsuarioResponseDto";

export type TarefaResponseDto = {
  id: number;
  projeto_id: number;
  status_id: number;
  user_id: number;
  titulo: string;
  descricao: string | null;
  data_inicio: string | null;
  data_fim: string | null;
  data_vencimento: string | null;
  etapa_id: number | null;
  projeto?: ProjetoResponseDto;
  status?: StatusResponseDto;
  etapa?: EtapaResponseDto;
  user?: UsuarioResponseDto;
  comentarios?: ComentarioResponseDto[];
};
