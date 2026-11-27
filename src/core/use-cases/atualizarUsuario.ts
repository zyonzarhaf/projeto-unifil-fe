import type {
  Autenticador,
  UsuarioInputDto,
  UsuarioRepository,
  VinculosDoUsuario,
} from "@/core/application-services/types";
import type { Usuario, UsuarioAutenticado } from "@/core/domain-model/types";

type Dependencias = {
  autenticador: Autenticador;
  usuarioRepository: UsuarioRepository;
};

const toUsuario = (
  dto: UsuarioInputDto
): Omit<Usuario, "id" | "organizacoesPapeis"> => {
  if (dto.senha && dto.senha !== dto.confirmacaoDaSenha)
    throw new Error("As senhas não coincidem");

  return {
    nome: dto.nome,
    sobrenome: dto.sobrenome,
    usuario: dto.usuario,
    email: dto.email,
    // Senha vazia preserva a atual
    ...(dto.senha && { senha: dto.senha }),
  };
};

// Quem pode atribuir organizações substitui a lista inteira; os demais só
// definem o papel na organização da sessão. Sem vínculos informados, ou
// editando o próprio usuário, os atuais são preservados
const toVinculos = (
  dto: UsuarioInputDto,
  autenticado: UsuarioAutenticado | null,
  editandoOProprioUsuario: boolean
): VinculosDoUsuario => {
  const { organizacoesPapeis } = dto;

  if (!organizacoesPapeis || !autenticado || editandoOProprioUsuario)
    return { tipo: "preservar" };

  if (autenticado.permissoes.includes("usuarios.atribuir-organizacoes"))
    return {
      tipo: "substituir",
      organizacoesPapeis: organizacoesPapeis.map((op) => ({
        organizacaoId: op.organizacaoId,
        papel: op.papel ?? null,
      })),
    };

  const papel = organizacoesPapeis.find(
    (op) => op.organizacaoId === autenticado.organizacaoId
  )?.papel;

  return papel ? { tipo: "papelNaSessao", papel } : { tipo: "preservar" };
};

export const atualizarUsuario =
  ({ autenticador, usuarioRepository }: Dependencias) =>
  async (id: number, dto: UsuarioInputDto) => {
    const autenticado = autenticador.usuarioAutenticado();

    await usuarioRepository.updateUsuarioById(
      id,
      toUsuario(dto),
      toVinculos(dto, autenticado, id === autenticado?.id)
    );
  };
