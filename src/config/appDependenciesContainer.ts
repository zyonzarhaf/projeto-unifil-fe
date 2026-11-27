import { createDependencyContainer } from "@/core/createDependencyContainer";
import { autenticador as autenticadorAuthentication } from "@/core/infrastructure/authentication/autenticador";
import { canvasTempoReal as canvasTempoRealRealtime } from "@/core/infrastructure/realtime/canvasTempoReal";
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
import { acompanharCanvas } from "@/core/use-cases/acompanharCanvas";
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
import { entrar } from "@/core/use-cases/entrar";
import { esqueciASenha } from "@/core/use-cases/esqueciASenha";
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
import { listarOrganizacoesDaSessao } from "@/core/use-cases/listarOrganizacoesDaSessao";
import { listarPapeis } from "@/core/use-cases/listarPapeis";
import { listarProjetos } from "@/core/use-cases/listarProjetos";
import { listarProjetosDaSessao } from "@/core/use-cases/listarProjetosDaSessao";
import { listarStatus } from "@/core/use-cases/listarStatus";
import { listarTarefas } from "@/core/use-cases/listarTarefas";
import { listarUsuarios } from "@/core/use-cases/listarUsuarios";
import { obterCanvas } from "@/core/use-cases/obterCanvas";
import { obterDashboard } from "@/core/use-cases/obterDashboard";
import { obterEtapa } from "@/core/use-cases/obterEtapa";
import { obterMetodologia } from "@/core/use-cases/obterMetodologia";
import { obterOrganizacao } from "@/core/use-cases/obterOrganizacao";
import { obterPapel } from "@/core/use-cases/obterPapel";
import { obterProjeto } from "@/core/use-cases/obterProjeto";
import { obterStatus } from "@/core/use-cases/obterStatus";
import { obterTarefa } from "@/core/use-cases/obterTarefa";
import { obterUsuario } from "@/core/use-cases/obterUsuario";
import { obterUsuarioAutenticado } from "@/core/use-cases/obterUsuarioAutenticado";
import { redefinirSenha } from "@/core/use-cases/redefinirSenha";
import { reordenarEtapas } from "@/core/use-cases/reordenarEtapas";
import { sair } from "@/core/use-cases/sair";
import { salvarCanvas } from "@/core/use-cases/salvarCanvas";
import { trocarOrganizacao } from "@/core/use-cases/trocarOrganizacao";
import { trocarProjeto } from "@/core/use-cases/trocarProjeto";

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
const usuarioRepository = usuario();
const dashboardRepository = dashboard();
const canvasRepository = canvas();
const canvasTempoReal = canvasTempoRealRealtime();

export const appDependenciesContainer = createDependencyContainer()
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
  .register(
    "atualizarUsuario",
    atualizarUsuario({ autenticador, usuarioRepository })
  )
  .register("criarUsuario", criarUsuario({ autenticador, usuarioRepository }))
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
  .register("reordenarEtapas", reordenarEtapas({ etapaRepository }))
  .register("entrar", entrar({ autenticador }))
  .register("esqueciASenha", esqueciASenha({ autenticador }))
  .register(
    "listarOrganizacoesDaSessao",
    listarOrganizacoesDaSessao({ sessaoRepository })
  )
  .register(
    "listarProjetosDaSessao",
    listarProjetosDaSessao({ sessaoRepository })
  )
  .register("acompanharCanvas", acompanharCanvas({ canvasTempoReal }))
  .register("obterCanvas", obterCanvas({ canvasRepository }))
  .register("obterDashboard", obterDashboard({ dashboardRepository }))
  .register(
    "obterUsuarioAutenticado",
    obterUsuarioAutenticado({ autenticador })
  )
  .register("redefinirSenha", redefinirSenha({ autenticador }))
  .register("sair", sair({ autenticador }))
  .register("salvarCanvas", salvarCanvas({ autenticador, canvasRepository }))
  .register("trocarOrganizacao", trocarOrganizacao({ sessaoRepository }))
  .register("trocarProjeto", trocarProjeto({ sessaoRepository }));

export type AppDependenciesContainer = typeof appDependenciesContainer;
