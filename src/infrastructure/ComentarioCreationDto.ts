export type ComentarioCreationDto = {
  projeto_id: number;
  tarefa_id: number;
  conteudo: string;
  parent_id?: number | null | undefined;
};
