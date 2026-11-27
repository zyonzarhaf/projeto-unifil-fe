import type {
  Autenticador,
  EsqueciASenhaInputDto,
} from "@/core/application-services/types";

type Dependencias = { autenticador: Autenticador };

export const esqueciASenha =
  ({ autenticador }: Dependencias) =>
  async (dto: EsqueciASenhaInputDto) => {
    await autenticador.esqueciASenha(dto.email);
  };
