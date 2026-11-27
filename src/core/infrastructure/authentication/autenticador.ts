import type {
  Autenticador,
  Credenciais,
  RedefinicaoDeSenha,
} from "@/core/application-services/types";
import type { UsuarioAutenticado } from "@/core/domain-model/types";

import { apiClient } from "../http/apiClient";
import { apiRoutes } from "../http/apiRoutes";
import type {
  EsqueciASenhaDataModel,
  LoginDataModel,
  RedefinicaoDeSenhaDataModel,
} from "../types";
import { claim, readJwtPayload } from "../utils/jwt";

const stringOrNull = (value: unknown) =>
  typeof value === "string" ? value : null;
const numberOrNull = (value: unknown) =>
  typeof value === "number" ? value : null;

const toUsuarioAutenticado = (claims: unknown): UsuarioAutenticado | null => {
  const id = Number(stringOrNull(claim(claims, "sub")));

  if (!id) return null;

  const permissoes = claim(claims, "permissions");

  return {
    id,
    nome: stringOrNull(claim(claims, "usuario_nome")) ?? "",
    sobrenome: stringOrNull(claim(claims, "usuario_sobrenome")) ?? "",
    usuario: stringOrNull(claim(claims, "usuario_usuario")),
    email: stringOrNull(claim(claims, "usuario_email")) ?? "",
    papel: stringOrNull(claim(claims, "usuario_papel")),
    permissoes: Array.isArray(permissoes)
      ? permissoes.filter((p): p is string => typeof p === "string")
      : [],
    organizacaoId: numberOrNull(claim(claims, "organizacao_id")),
    organizacaoNome: stringOrNull(claim(claims, "organizacao_nome")),
    projetoId: numberOrNull(claim(claims, "projeto_id")),
    projetoTitulo: stringOrNull(claim(claims, "projeto_titulo")),
  };
};

const toLoginDataModel = (credenciais: Credenciais): LoginDataModel => ({
  email: credenciais.email,
  password: credenciais.senha,
});

const toEsqueciASenhaDataModel = (email: string): EsqueciASenhaDataModel => ({
  email,
});

const toRedefinicaoDeSenhaDataModel = (
  redefinicao: RedefinicaoDeSenha
): RedefinicaoDeSenhaDataModel => ({
  email: redefinicao.email,
  password: redefinicao.senha,
  // A confirmação já foi conferida no caso de uso
  password_confirmation: redefinicao.senha,
  token: redefinicao.token,
});

export const autenticador = (): Autenticador => ({
  esqueciASenha: async (email) => {
    await apiClient.get(apiRoutes.CSRF_COOKIE);
    await apiClient.post(
      apiRoutes.FORGOT_PASSWORD,
      toEsqueciASenhaDataModel(email)
    );
  },

  usuarioAutenticado: () => {
    return toUsuarioAutenticado(readJwtPayload({ decompress: true }));
  },

  entrar: async (credenciais) => {
    await apiClient.get(apiRoutes.CSRF_COOKIE);
    await apiClient.post(apiRoutes.LOGIN, toLoginDataModel(credenciais));

    return toUsuarioAutenticado(readJwtPayload({ decompress: true }));
  },

  sair: async () => {
    await apiClient.post(apiRoutes.LOGOUT);

    return toUsuarioAutenticado(readJwtPayload({ decompress: true }));
  },

  redefinirSenha: async (redefinicao) => {
    await apiClient.get(apiRoutes.CSRF_COOKIE);
    await apiClient.post(
      apiRoutes.RESET_PASSWORD,
      toRedefinicaoDeSenhaDataModel(redefinicao)
    );
  },
});
