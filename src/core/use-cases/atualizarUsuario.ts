import type {
  UsuarioInputDto,
  UsuarioRepository,
} from "@/core/application-services/types";
import type { Usuario } from "@/core/domain-model/types";

type Dependencias = { usuarioRepository: UsuarioRepository };

const toUsuario = (dto: UsuarioInputDto): Omit<Usuario, "id"> => {
  if (dto.senha && dto.senha !== dto.confirmacaoDaSenha)
    throw new Error("As senhas não coincidem");

  return {
    nome: dto.nome,
    sobrenome: dto.sobrenome,
    usuario: dto.usuario,
    email: dto.email,
    // Senha vazia preserva a atual
    ...(dto.senha && { senha: dto.senha }),
    // Sem vínculos informados, os atuais são preservados
    ...(dto.organizacoesPapeis && {
      organizacoesPapeis: dto.organizacoesPapeis.map((op) => ({
        organizacaoId: op.organizacaoId,
        organizacaoNome: null,
        papel: op.papel ?? null,
      })),
    }),
  };
};

export const atualizarUsuario =
  ({ usuarioRepository }: Dependencias) =>
  async (id: number, dto: UsuarioInputDto) => {
    await usuarioRepository.updateUsuarioById(id, toUsuario(dto));
  };
