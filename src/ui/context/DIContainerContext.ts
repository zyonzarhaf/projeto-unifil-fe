import { createContext } from "react";

import { CreateLaravelApiResponseTransformer } from "@/infrastructure";

export const createDIContainer = () => ({
  authenticator: async () => {
    const [{ AxiosAuthenticator, MeMapper }] = await Promise.all([
      import("@/features/auth/infrastructure"),
    ]);
    return AxiosAuthenticator(
      CreateLaravelApiResponseTransformer({
        toDomain: MeMapper.toMe,
        toDomainCollection: MeMapper.toMeCollection,
      })
    );
  },

  organizacaoCtxRepository: async () => {
    const [{ AxiosOrganizacaoCtxRepository, OrganizacaoCtxMapper }] =
      await Promise.all([import("@/features/ctx/infrastructure")]);
    return AxiosOrganizacaoCtxRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: OrganizacaoCtxMapper.toOrganizacaoCtx,
        toDomainCollection: OrganizacaoCtxMapper.toOrganizacaoCtxCollection,
      })
    );
  },

  projetoCtxRepository: async () => {
    const [{ AxiosProjetoCtxRepository, ProjetoCtxMapper }] = await Promise.all(
      [import("@/features/ctx/infrastructure")]
    );
    return AxiosProjetoCtxRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: ProjetoCtxMapper.toProjetoCtx,
        toDomainCollection: ProjetoCtxMapper.toProjetoCtxCollection,
      })
    );
  },

  statusRepository: async () => {
    const [{ default: AxiosStatusRepository }, { default: StatusMapper }] =
      await Promise.all([
        import("@/infrastructure/AxiosStatusRepository"),
        import("@/infrastructure/StatusMapper"),
      ]);
    return AxiosStatusRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: StatusMapper.toStatus,
        toDomainCollection: StatusMapper.toStatusCollection,
      })
    );
  },

  metodologiaRepository: async () => {
    const [
      { default: AxiosMetodologiaRepository },
      { default: MetodologiaMapper },
    ] = await Promise.all([
      import("@/infrastructure/AxiosMetodologiaRepository"),
      import("@/infrastructure/MetodologiaMapper"),
    ]);
    return AxiosMetodologiaRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: MetodologiaMapper.toMetodologia,
        toDomainCollection: MetodologiaMapper.toMetodologiaCollection,
      })
    );
  },

  papelRepository: async () => {
    const [{ default: AxiosPapelRepository }, { default: PapelMapper }] =
      await Promise.all([
        import("@/infrastructure/AxiosPapelRepository"),
        import("@/infrastructure/PapelMapper"),
      ]);
    return AxiosPapelRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: PapelMapper.toPapel,
        toDomainCollection: PapelMapper.toPapelCollection,
      })
    );
  },

  etapaRepository: async () => {
    const [{ default: AxiosEtapaRepository }, { default: EtapaMapper }] =
      await Promise.all([
        import("@/infrastructure/AxiosEtapaRepository"),
        import("@/infrastructure/EtapaMapper"),
      ]);
    return AxiosEtapaRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: EtapaMapper.toEtapa,
        toDomainCollection: EtapaMapper.toEtapaCollection,
      })
    );
  },

  projetoRepository: async () => {
    const [{ default: AxiosProjetoRepository }, { default: ProjetoMapper }] =
      await Promise.all([
        import("@/infrastructure/AxiosProjetoRepository"),
        import("@/infrastructure/ProjetoMapper"),
      ]);
    return AxiosProjetoRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: ProjetoMapper.toProjeto,
        toDomainCollection: ProjetoMapper.toProjetoCollection,
      })
    );
  },

  tarefaRepository: async () => {
    const [{ default: AxiosTarefaRepository }, { default: TarefaMapper }] =
      await Promise.all([
        import("@/infrastructure/AxiosTarefaRepository"),
        import("@/infrastructure/TarefaMapper"),
      ]);
    return AxiosTarefaRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: TarefaMapper.toTarefa,
        toDomainCollection: TarefaMapper.toTarefaCollection,
      })
    );
  },

  comentarioRepository: async () => {
    const [
      { default: AxiosComentarioRepository },
      { default: ComentarioMapper },
    ] = await Promise.all([
      import("@/infrastructure/AxiosComentarioRepository"),
      import("@/infrastructure/ComentarioMapper"),
    ]);
    return AxiosComentarioRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: ComentarioMapper.toComentario,
        toDomainCollection: ComentarioMapper.toComentarioCollection,
      })
    );
  },

  usuarioRepository: async () => {
    const [{ AxiosUsuarioRepository, UsuarioMapper }] = await Promise.all([
      import("@/features/usuarios/infrastructure"),
    ]);
    return AxiosUsuarioRepository(
      CreateLaravelApiResponseTransformer({
        toDomain: UsuarioMapper.toUsuario,
        toDomainCollection: UsuarioMapper.toUsuarioCollection,
      })
    );
  },

  canvasRepository: async () => {
    const [{ AxiosCanvasRepository }] = await Promise.all([
      import("@/features/metodologias/infrastructure"),
    ]);
    return AxiosCanvasRepository();
  },
});

export const DIContainerContext = createContext<ReturnType<
  typeof createDIContainer
> | null>(null);
