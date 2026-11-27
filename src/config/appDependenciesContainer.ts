import { createDependencyContainer } from "@/core/createDependencyContainer";
import { autenticador as autenticadorAuthentication } from "@/core/infrastructure/authentication/autenticador";
import { canvas } from "@/core/infrastructure/repositories/canvas";
import { comentario } from "@/core/infrastructure/repositories/comentario";
import { dashboard } from "@/core/infrastructure/repositories/dashboard";
import { etapa } from "@/core/infrastructure/repositories/etapa";
import { metodologia } from "@/core/infrastructure/repositories/metodologia";
import { organizacao } from "@/core/infrastructure/repositories/organizacao";
import { papel } from "@/core/infrastructure/repositories/papel";
import { projeto } from "@/core/infrastructure/repositories/projeto";
import { sessao } from "@/core/infrastructure/repositories/sessao";
import { status } from "@/core/infrastructure/repositories/status";
import { tarefa } from "@/core/infrastructure/repositories/tarefa";
import { usuario } from "@/core/infrastructure/repositories/usuario";
import { atualizarComentario } from "@/core/use-cases/atualizarComentario";
import { atualizarEtapa } from "@/core/use-cases/atualizarEtapa";
import { atualizarMetodologia } from "@/core/use-cases/atualizarMetodologia";
import { atualizarOrganizacao } from "@/core/use-cases/atualizarOrganizacao";
import { atualizarPapel } from "@/core/use-cases/atualizarPapel";
import { atualizarProjeto } from "@/core/use-cases/atualizarProjeto";
import { atualizarStatus } from "@/core/use-cases/atualizarStatus";
import { atualizarTarefa } from "@/core/use-cases/atualizarTarefa";
import { atualizarUsuario } from "@/core/use-cases/atualizarUsuario";
import { criarComentario } from "@/core/use-cases/criarComentario";
import { criarEtapa } from "@/core/use-cases/criarEtapa";
import { criarMetodologia } from "@/core/use-cases/criarMetodologia";
import { criarOrganizacao } from "@/core/use-cases/criarOrganizacao";
import { criarPapel } from "@/core/use-cases/criarPapel";
import { criarProjeto } from "@/core/use-cases/criarProjeto";
import { criarStatus } from "@/core/use-cases/criarStatus";
import { criarTarefa } from "@/core/use-cases/criarTarefa";
import { criarUsuario } from "@/core/use-cases/criarUsuario";
import { excluirComentario } from "@/core/use-cases/excluirComentario";
import { excluirEtapa } from "@/core/use-cases/excluirEtapa";
import { excluirMetodologia } from "@/core/use-cases/excluirMetodologia";
import { excluirOrganizacao } from "@/core/use-cases/excluirOrganizacao";
import { excluirPapel } from "@/core/use-cases/excluirPapel";
import { excluirProjeto } from "@/core/use-cases/excluirProjeto";
import { excluirStatus } from "@/core/use-cases/excluirStatus";
import { excluirTarefa } from "@/core/use-cases/excluirTarefa";
import { excluirUsuario } from "@/core/use-cases/excluirUsuario";
import { listarComentarios } from "@/core/use-cases/listarComentarios";
import { listarEtapas } from "@/core/use-cases/listarEtapas";
import { listarMetodologias } from "@/core/use-cases/listarMetodologias";
import { listarOrganizacoes } from "@/core/use-cases/listarOrganizacoes";
import { listarPapeis } from "@/core/use-cases/listarPapeis";
import { listarProjetos } from "@/core/use-cases/listarProjetos";
import { listarStatus } from "@/core/use-cases/listarStatus";
import { listarTarefas } from "@/core/use-cases/listarTarefas";
import { listarUsuarios } from "@/core/use-cases/listarUsuarios";
import { obterEtapa } from "@/core/use-cases/obterEtapa";
import { obterMetodologia } from "@/core/use-cases/obterMetodologia";
import { obterOrganizacao } from "@/core/use-cases/obterOrganizacao";
import { obterPapel } from "@/core/use-cases/obterPapel";
import { obterProjeto } from "@/core/use-cases/obterProjeto";
import { obterStatus } from "@/core/use-cases/obterStatus";
import { obterTarefa } from "@/core/use-cases/obterTarefa";
import { obterUsuario } from "@/core/use-cases/obterUsuario";
import { reordenarEtapas } from "@/core/use-cases/reordenarEtapas";

const autenticador = autenticadorAuthentication();
const sessaoRepository = sessao();
const organizacaoRepository = organizacao();
const statusRepository = status();
const metodologiaRepository = metodologia();
const papelRepository = papel();
const etapaRepository = etapa();
const projetoRepository = projeto();
const tarefaRepository = tarefa();
const comentarioRepository = comentario();
const usuarioRepository = usuario({ autenticador });
const dashboardRepository = dashboard();

export const appDependenciesContainer = createDependencyContainer()
  .register("autenticador", autenticador)
  .register("sessaoRepository", sessaoRepository)
  .register("organizacaoRepository", organizacaoRepository)
  .register("statusRepository", statusRepository)
  .register("metodologiaRepository", metodologiaRepository)
  .register("papelRepository", papelRepository)
  .register("etapaRepository", etapaRepository)
  .register("projetoRepository", projetoRepository)
  .register("tarefaRepository", tarefaRepository)
  .register("comentarioRepository", comentarioRepository)
  .register("usuarioRepository", usuarioRepository)
  .register("canvasRepository", canvas())
  .register("dashboardRepository", dashboardRepository)
  .register(
    "atualizarComentario",
    atualizarComentario({ comentarioRepository })
  )
  .register("criarComentario", criarComentario({ comentarioRepository }))
  .register("atualizarEtapa", atualizarEtapa({ etapaRepository }))
  .register(
    "atualizarMetodologia",
    atualizarMetodologia({ metodologiaRepository })
  )
  .register(
    "atualizarOrganizacao",
    atualizarOrganizacao({ organizacaoRepository })
  )
  .register("atualizarProjeto", atualizarProjeto({ projetoRepository }))
  .register("atualizarPapel", atualizarPapel({ papelRepository }))
  .register("criarPapel", criarPapel({ papelRepository }))
  .register("atualizarStatus", atualizarStatus({ statusRepository }))
  .register("criarStatus", criarStatus({ statusRepository }))
  .register("atualizarUsuario", atualizarUsuario({ usuarioRepository }))
  .register("criarUsuario", criarUsuario({ usuarioRepository }))
  .register("atualizarTarefa", atualizarTarefa({ tarefaRepository }))
  .register("criarEtapa", criarEtapa({ etapaRepository }))
  .register("criarMetodologia", criarMetodologia({ metodologiaRepository }))
  .register("criarOrganizacao", criarOrganizacao({ organizacaoRepository }))
  .register("criarProjeto", criarProjeto({ projetoRepository }))
  .register("criarTarefa", criarTarefa({ tarefaRepository }))
  .register("excluirComentario", excluirComentario({ comentarioRepository }))
  .register("excluirEtapa", excluirEtapa({ etapaRepository }))
  .register("excluirMetodologia", excluirMetodologia({ metodologiaRepository }))
  .register("excluirOrganizacao", excluirOrganizacao({ organizacaoRepository }))
  .register("excluirPapel", excluirPapel({ papelRepository }))
  .register("excluirProjeto", excluirProjeto({ projetoRepository }))
  .register("excluirStatus", excluirStatus({ statusRepository }))
  .register("excluirTarefa", excluirTarefa({ tarefaRepository }))
  .register("excluirUsuario", excluirUsuario({ usuarioRepository }))
  .register("listarComentarios", listarComentarios({ comentarioRepository }))
  .register("listarEtapas", listarEtapas({ etapaRepository }))
  .register("listarMetodologias", listarMetodologias({ metodologiaRepository }))
  .register("listarOrganizacoes", listarOrganizacoes({ organizacaoRepository }))
  .register("listarPapeis", listarPapeis({ papelRepository }))
  .register("listarProjetos", listarProjetos({ projetoRepository }))
  .register("listarStatus", listarStatus({ statusRepository }))
  .register("listarTarefas", listarTarefas({ tarefaRepository }))
  .register("listarUsuarios", listarUsuarios({ usuarioRepository }))
  .register("obterEtapa", obterEtapa({ etapaRepository }))
  .register("obterMetodologia", obterMetodologia({ metodologiaRepository }))
  .register("obterOrganizacao", obterOrganizacao({ organizacaoRepository }))
  .register("obterPapel", obterPapel({ papelRepository }))
  .register("obterProjeto", obterProjeto({ projetoRepository }))
  .register("obterStatus", obterStatus({ statusRepository }))
  .register("obterTarefa", obterTarefa({ tarefaRepository }))
  .register("obterUsuario", obterUsuario({ usuarioRepository }))
  .register("reordenarEtapas", reordenarEtapas({ etapaRepository }));

export type AppDependenciesContainer = typeof appDependenciesContainer;
