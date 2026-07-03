import { createContext } from "react";

import { CreateLaravelApiResponseTransformer } from "@/infrastructure";

export const createFactories = () => ({
  authenticationService: async () => {
    const [
      { default: AuthenticationServiceFactory },
      { AxiosAuthenticator, MeMapper },
    ] = await Promise.all([
      import("@/features/auth/application-services/AuthenticationServiceFactory"),
      import("@/features/auth/infrastructure"),
    ]);
    return AuthenticationServiceFactory({
      authenticator: AxiosAuthenticator(
        CreateLaravelApiResponseTransformer({
          toDomain: MeMapper.toMe,
          toDomainCollection: MeMapper.toMeCollection,
        })
      ),
    });
  },

  organizacaoCtxService: async () => {
    const [
      { default: OrganizacaoCtxServiceFactory },
      { AxiosOrganizacaoCtxRepository, OrganizacaoCtxMapper },
    ] = await Promise.all([
      import("@/features/ctx/application-services/OrganizacaoCtxServiceFactory"),
      import("@/features/ctx/infrastructure"),
    ]);
    return OrganizacaoCtxServiceFactory({
      organizacaoCtxRepository: AxiosOrganizacaoCtxRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: OrganizacaoCtxMapper.toOrganizacaoCtx,
          toDomainCollection: OrganizacaoCtxMapper.toOrganizacaoCtxCollection,
        })
      ),
    });
  },

  projetoCtxService: async () => {
    const [
      { default: ProjetoCtxServiceFactory },
      { AxiosProjetoCtxRepository, ProjetoCtxMapper },
    ] = await Promise.all([
      import("@/features/ctx/application-services/ProjetoCtxServiceFactory"),
      import("@/features/ctx/infrastructure"),
    ]);
    return ProjetoCtxServiceFactory({
      projetoCtxRepository: AxiosProjetoCtxRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: ProjetoCtxMapper.toProjetoCtx,
          toDomainCollection: ProjetoCtxMapper.toProjetoCtxCollection,
        })
      ),
    });
  },

  statusService: async () => {
    const [
      { default: StatusServiceFactory },
      { default: AxiosStatusRepository },
      { default: StatusMapper },
    ] = await Promise.all([
      import("@/application-services/StatusServiceFactory"),
      import("@/infrastructure/AxiosStatusRepository"),
      import("@/infrastructure/StatusMapper"),
    ]);
    return StatusServiceFactory({
      statusRepository: AxiosStatusRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: StatusMapper.toStatus,
          toDomainCollection: StatusMapper.toStatusCollection,
        })
      ),
    });
  },

  metodologiaService: async () => {
    const [
      { default: MetodologiaServiceFactory },
      { default: AxiosMetodologiaRepository },
      { default: MetodologiaMapper },
    ] = await Promise.all([
      import("@/application-services/MetodologiaServiceFactory"),
      import("@/infrastructure/AxiosMetodologiaRepository"),
      import("@/infrastructure/MetodologiaMapper"),
    ]);
    return MetodologiaServiceFactory({
      metodologiaRepository: AxiosMetodologiaRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: MetodologiaMapper.toMetodologia,
          toDomainCollection: MetodologiaMapper.toMetodologiaCollection,
        })
      ),
    });
  },

  papelService: async () => {
    const [
      { default: PapelServiceFactory },
      { default: AxiosPapelRepository },
      { default: PapelMapper },
    ] = await Promise.all([
      import("@/application-services/PapelServiceFactory"),
      import("@/infrastructure/AxiosPapelRepository"),
      import("@/infrastructure/PapelMapper"),
    ]);
    return PapelServiceFactory({
      papelRepository: AxiosPapelRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: PapelMapper.toPapel,
          toDomainCollection: PapelMapper.toPapelCollection,
        })
      ),
    });
  },

  etapaService: async () => {
    const [
      { default: EtapaServiceFactory },
      { default: AxiosEtapaRepository },
      { default: EtapaMapper },
    ] = await Promise.all([
      import("@/application-services/EtapaServiceFactory"),
      import("@/infrastructure/AxiosEtapaRepository"),
      import("@/infrastructure/EtapaMapper"),
    ]);
    return EtapaServiceFactory({
      etapaRepository: AxiosEtapaRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: EtapaMapper.toEtapa,
          toDomainCollection: EtapaMapper.toEtapaCollection,
        })
      ),
    });
  },

  projetoService: async () => {
    const [
      { default: ProjetoServiceFactory },
      { default: AxiosProjetoRepository },
      { default: ProjetoMapper },
    ] = await Promise.all([
      import("@/application-services/ProjetoServiceFactory"),
      import("@/infrastructure/AxiosProjetoRepository"),
      import("@/infrastructure/ProjetoMapper"),
    ]);
    return ProjetoServiceFactory({
      projetoRepository: AxiosProjetoRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: ProjetoMapper.toProjeto,
          toDomainCollection: ProjetoMapper.toProjetoCollection,
        })
      ),
    });
  },

  tarefaService: async () => {
    const [
      { default: TarefaServiceFactory },
      { default: AxiosTarefaRepository },
      { default: TarefaMapper },
    ] = await Promise.all([
      import("@/application-services/TarefaServiceFactory"),
      import("@/infrastructure/AxiosTarefaRepository"),
      import("@/infrastructure/TarefaMapper"),
    ]);
    return TarefaServiceFactory({
      tarefaRepository: AxiosTarefaRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: TarefaMapper.toTarefa,
          toDomainCollection: TarefaMapper.toTarefaCollection,
        })
      ),
    });
  },

  comentarioService: async () => {
    const [
      { default: ComentarioServiceFactory },
      { default: AxiosComentarioRepository },
      { default: ComentarioMapper },
    ] = await Promise.all([
      import("@/application-services/ComentarioServiceFactory"),
      import("@/infrastructure/AxiosComentarioRepository"),
      import("@/infrastructure/ComentarioMapper"),
    ]);
    return ComentarioServiceFactory({
      comentarioRepository: AxiosComentarioRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: ComentarioMapper.toComentario,
          toDomainCollection: ComentarioMapper.toComentarioCollection,
        })
      ),
    });
  },

  usuarioService: async () => {
    const [
      { default: UsuarioServiceFactory },
      { AxiosUsuarioRepository, UsuarioMapper },
    ] = await Promise.all([
      import("@/features/usuarios/application-services/UsuarioServiceFactory"),
      import("@/features/usuarios/infrastructure"),
    ]);
    return UsuarioServiceFactory({
      usuarioRepository: AxiosUsuarioRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: UsuarioMapper.toUsuario,
          toDomainCollection: UsuarioMapper.toUsuarioCollection,
        })
      ),
    });
  },

  canvasService: async () => {
    const [
      { default: CanvasServiceFactory },
      { AxiosCanvasRepository },
    ] = await Promise.all([
      import("@/features/metodologias/application-services/CanvasServiceFactory"),
      import("@/features/metodologias/infrastructure"),
    ]);
    return CanvasServiceFactory({
      canvasRepository: AxiosCanvasRepository(),
    });
  },
});

export type Factories = ReturnType<typeof createFactories>;

export const DIContainerContext = createContext<Factories | null>(null);
