export type ComentarioCreationDto = {
  conteudo: string;
  tarefa_id: number;
  parent_id?: number | null | undefined;
  user_id?: number | null | undefined;
};
