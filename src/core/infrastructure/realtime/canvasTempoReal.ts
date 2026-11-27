import type {
  CanvasTempoReal,
  SessaoDoCanvas,
} from "@/core/application-services/types";
import type {
  ParticipanteDoCanvas,
  PosicaoDeNo,
} from "@/core/domain-model/types";

import type {
  CanvasAtualizadoDataModel,
  CursorDoCanvasDataModel,
  EntidadeDoCanvasAlteradaDataModel,
  ParticipanteDoCanvasDataModel,
  PosicoesDosNosDataModel,
} from "../types";

import { obterEcho } from "./echo";

const toParticipanteDoCanvas = (
  dataModel: ParticipanteDoCanvasDataModel
): ParticipanteDoCanvas => ({
  id: dataModel.id,
  nome: dataModel.nome,
  sobrenome: dataModel.sobrenome,
  usuario: dataModel.usuario,
});

const toPosicaoDeNo = ({
  id,
  x,
  y,
}: PosicoesDosNosDataModel["posicoes"][number]): PosicaoDeNo => ({
  nodeId: id,
  x,
  y,
});

// Canal de presença do canvas do projeto (routes/channels.php da API)
const canal = (projetoId: number) => `projeto.${projetoId}.canvas`;

// Nomes dos eventos de cliente; o Reverb só aceita de membros do canal
const eventos = { cursor: "cursor", posicoes: "posicoes" };

const sessaoSemTempoReal: SessaoDoCanvas = {
  parar: () => {},
  enviarCursor: () => {},
  enviarPosicoes: () => {},
};

export const canvasTempoReal = (): CanvasTempoReal => ({
  acompanhar: (projetoId, usuarioId, ouvintes) => {
    const echo = obterEcho();

    // Sem Reverb configurado o canvas funciona, só não avisa ninguém
    if (!echo) return sessaoSemTempoReal;

    let participantes: ParticipanteDoCanvas[] = [];

    const avisarParticipantes = (proximos: ParticipanteDoCanvas[]) => {
      participantes = proximos;
      ouvintes.aoMudarParticipantes(participantes);
    };

    const canalDoCanvas = echo
      .join(canal(projetoId))
      .here((membros: ParticipanteDoCanvasDataModel[]) =>
        avisarParticipantes(membros.map(toParticipanteDoCanvas))
      )
      .joining((membro: ParticipanteDoCanvasDataModel) =>
        avisarParticipantes([
          ...participantes.filter((p) => p.id !== membro.id),
          toParticipanteDoCanvas(membro),
        ])
      )
      .leaving((membro: ParticipanteDoCanvasDataModel) => {
        avisarParticipantes(participantes.filter((p) => p.id !== membro.id));
        ouvintes.aoMoverCursor({ usuarioId: membro.id, ponto: null });
      })
      // broadcastAs com nome próprio: o ponto inicial dispensa o namespace
      .listen(".canvas.atualizado", (evento: CanvasAtualizadoDataModel) =>
        ouvintes.aoSalvar({ usuarioId: evento.usuario_id })
      )
      .listen(
        ".canvas.entidade-alterada",
        (evento: EntidadeDoCanvasAlteradaDataModel) =>
          ouvintes.aoAlterarEntidade({
            entityType: evento.entity_type,
            entityId: evento.entity_id,
          })
      )
      .listenForWhisper(eventos.cursor, (evento: CursorDoCanvasDataModel) =>
        ouvintes.aoMoverCursor({
          usuarioId: evento.usuario_id,
          ponto: evento.ponto,
        })
      )
      .listenForWhisper(eventos.posicoes, (evento: PosicoesDosNosDataModel) =>
        ouvintes.aoMoverNos({
          usuarioId: evento.usuario_id,
          posicoes: evento.posicoes.map(toPosicaoDeNo),
        })
      );

    return {
      parar: () => echo.leave(canal(projetoId)),
      enviarCursor: (ponto) => {
        const evento: CursorDoCanvasDataModel = {
          usuario_id: usuarioId,
          ponto,
        };
        canalDoCanvas.whisper(eventos.cursor, evento);
      },
      enviarPosicoes: (posicoes) => {
        const evento: PosicoesDosNosDataModel = {
          usuario_id: usuarioId,
          posicoes: posicoes.map(({ nodeId, x, y }) => ({ id: nodeId, x, y })),
        };
        canalDoCanvas.whisper(eventos.posicoes, evento);
      },
    };
  },
});
