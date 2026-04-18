import { createContext } from "react";

import { CreateLaravelApiResponseTransformer } from "@/infrastructure";

export const createFactories = () => ({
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

  authenticationService: async () => {
    const [
      { default: AuthenticationServiceFactory },
      { default: AxiosAuthenticator },
      { default: MeMapper },
    ] = await Promise.all([
      import("@/features/usuarios/application-services/AuthenticationServiceFactory"),
      import("@/features/usuarios/infrastructure/AxiosAuthenticator"),
      import("@/features/usuarios/infrastructure/MeMapper"),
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

  tenantUsuarioService: async () => {
    const [
      { default: TenantUsuarioServiceFactory },
      { default: AxiosTenantUsuarioRepository },
      { default: UsuarioMapper },
    ] = await Promise.all([
      import("@/application-services/TenantUsuarioServiceFactory"),
      import("@/infrastructure/AxiosTenantUsuarioRepository"),
      import("@/infrastructure/UsuarioMapper"),
    ]);
    return TenantUsuarioServiceFactory({
      tenantUsuarioRepository: AxiosTenantUsuarioRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: UsuarioMapper.toUsuario,
          toDomainCollection: UsuarioMapper.toUsuarioCollection,
        })
      ),
    });
  },

  projetoUsuarioService: async () => {
    const [
      { default: ProjetoUsuarioServiceFactory },
      { default: AxiosProjetoUsuarioRepository },
      { default: UsuarioMapper },
    ] = await Promise.all([
      import("@/application-services/ProjetoUsuarioServiceFactory"),
      import("@/infrastructure/AxiosProjetoUsuarioRepository"),
      import("@/infrastructure/UsuarioMapper"),
    ]);
    return ProjetoUsuarioServiceFactory({
      projetoUsuarioRepository: AxiosProjetoUsuarioRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: UsuarioMapper.toUsuario,
          toDomainCollection: UsuarioMapper.toUsuarioCollection,
        })
      ),
    });
  },

  tenantService: async () => {
    const [
      { default: TenantServiceFactory },
      { default: AxiosTenantRepository },
      { default: TenantMapper },
    ] = await Promise.all([
      import("@/features/tenants/application-services/TenantServiceFactory"),
      import("@/features/tenants/infrastructure/AxiosTenantRepository"),
      import("@/features/tenants/infrastructure/TenantMapper"),
    ]);
    return TenantServiceFactory({
      tenantRepository: AxiosTenantRepository(
        CreateLaravelApiResponseTransformer({
          toDomain: TenantMapper.toTenant,
          toDomainCollection: TenantMapper.toTenantCollection,
        })
      ),
    });
  },
});

export type Factories = ReturnType<typeof createFactories>;

export const DIContainerContext = createContext<Factories | null>(null);
