import type {
  Autenticador,
  RedefinicaoDeSenha,
  RedefinicaoDeSenhaInputDto,
} from "@/core/application-services/types";

type Dependencias = { autenticador: Autenticador };

const toRedefinicaoDeSenha = (
  dto: RedefinicaoDeSenhaInputDto
): RedefinicaoDeSenha => {
  if (dto.senha !== dto.confirmacaoDaSenha)
    throw new Error("As senhas não coincidem");

  return { email: dto.email, senha: dto.senha, token: dto.token };
};

export const redefinirSenha =
  ({ autenticador }: Dependencias) =>
  async (dto: RedefinicaoDeSenhaInputDto) => {
    await autenticador.redefinirSenha(toRedefinicaoDeSenha(dto));
  };
