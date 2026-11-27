import type { UsuarioOutputDto } from "@/core/application-services/types";

type Props = {
  usuarios: UsuarioOutputDto[];
  usuarioAutenticadoId: number | undefined;
  // Sem atualizar-entre-organizacoes, o administrador só altera e exclui membros
  gerenciaQualquerPapel: boolean;
};

const colunas = [
  { id: "nome", titulo: "Nome", ordenavel: true, filtro: "texto" },
  { id: "sobrenome", titulo: "Sobrenome", ordenavel: true, filtro: "texto" },
  // A API não filtra nem ordena por usuario
  { id: "usuario", titulo: "Usuário", ordenavel: false },
  { id: "email", titulo: "E-mail", ordenavel: true, filtro: "texto" },
] as const;

// A própria conta é editada no perfil e não pode ser excluída
const toAcoes = (
  usuario: UsuarioOutputDto,
  { usuarioAutenticadoId, gerenciaQualquerPapel }: Omit<Props, "usuarios">
) => {
  if (usuario.id === usuarioAutenticadoId) return "perfil";

  return gerenciaQualquerPapel ||
    usuario.organizacoesPapeis[0]?.papel === "membro"
    ? "gerenciar"
    : "nenhuma";
};

export const UsuarioTablePresenter = ({ usuarios, ...permissoes }: Props) => ({
  colunas,
  linhas: usuarios.map((usuario) => ({
    id: usuario.id,
    nome: usuario.nome,
    sobrenome: usuario.sobrenome,
    usuario: usuario.usuario ?? "—",
    email: usuario.email,
    acoes: toAcoes(usuario, permissoes),
  })),
});

export type UsuarioTableViewModel = ReturnType<typeof UsuarioTablePresenter>;
