import type {
  Ordenacao,
  OrdenacaoInputDto,
  UsuarioCampoOrdenavel,
  UsuarioConsulta,
  UsuarioConsultaInputDto,
  UsuarioFiltros,
  UsuarioFiltrosInputDto,
  UsuarioOutputDto,
  UsuarioRepository,
} from "@/core/application-services/types";
import type { Usuario } from "@/core/domain-model/types";

type Dependencias = { usuarioRepository: UsuarioRepository };

const camposOrdenaveis: Record<UsuarioCampoOrdenavel, true> = {
  id: true,
  nome: true,
  sobrenome: true,
  email: true,
};

const isCampoOrdenavel = (campo: string): campo is UsuarioCampoOrdenavel =>
  Object.hasOwn(camposOrdenaveis, campo);

const toOrdenacao = ({
  campo,
  decrescente,
}: OrdenacaoInputDto): Ordenacao<UsuarioCampoOrdenavel> => {
  if (!isCampoOrdenavel(campo))
    throw new Error(`Não é possível ordenar usuários por ${campo}`);

  return { campo, decrescente };
};

const semTextoVazio = <T>(valor: T | undefined) =>
  valor === "" ? undefined : valor;

const toUsuarioFiltros = (filtros: UsuarioFiltrosInputDto): UsuarioFiltros => ({
  id: filtros.id,
  nome: semTextoVazio(filtros.nome),
  sobrenome: semTextoVazio(filtros.sobrenome),
  email: semTextoVazio(filtros.email),
});

const toUsuarioConsulta = (dto: UsuarioConsultaInputDto): UsuarioConsulta => ({
  pagina: dto.pagina,
  itensPorPagina: dto.itensPorPagina,
  ordenacao: dto.ordenacao && toOrdenacao(dto.ordenacao),
  filtros: dto.filtros && toUsuarioFiltros(dto.filtros),
});

const toUsuarioOutputDto = (usuario: Usuario): UsuarioOutputDto => ({
  id: usuario.id,
  nome: usuario.nome,
  sobrenome: usuario.sobrenome,
  usuario: usuario.usuario,
  email: usuario.email,
  organizacoesPapeis: (usuario.organizacoesPapeis ?? []).map(
    (organizacaoPapel) => ({
      organizacaoId: organizacaoPapel.organizacaoId,
      organizacaoNome: organizacaoPapel.organizacaoNome,
      papel: organizacaoPapel.papel,
    })
  ),
});

export const listarUsuarios =
  ({ usuarioRepository }: Dependencias) =>
  async (dto: UsuarioConsultaInputDto = {}) => {
    const resposta = await usuarioRepository.findUsuarios(
      toUsuarioConsulta(dto)
    );

    return { ...resposta, items: resposta.items.map(toUsuarioOutputDto) };
  };
