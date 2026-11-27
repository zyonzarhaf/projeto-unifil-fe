import type {
  CanvasTempoReal,
  OuvintesDoCanvasOutputDto,
  ParticipanteDoCanvasOutputDto,
  PosicaoDeNoOutputDto,
  SessaoDoCanvasOutputDto,
} from "@/core/application-services/types";
import type {
  ParticipanteDoCanvas,
  PosicaoDeNo,
} from "@/core/domain-model/types";

type Dependencias = { canvasTempoReal: CanvasTempoReal };

const toParticipanteDoCanvasOutputDto = (
  participante: ParticipanteDoCanvas
): ParticipanteDoCanvasOutputDto => ({
  id: participante.id,
  nome:
    [participante.nome, participante.sobrenome].filter(Boolean).join(" ") ||
    participante.usuario ||
    `Usuário #${participante.id}`,
});

const toPosicaoDeNoOutputDto = (
  posicao: PosicaoDeNo
): PosicaoDeNoOutputDto => ({
  nodeId: posicao.nodeId,
  x: posicao.x,
  y: posicao.y,
});

const toPosicaoDeNo = (dto: PosicaoDeNoOutputDto): PosicaoDeNo => ({
  nodeId: dto.nodeId,
  x: dto.x,
  y: dto.y,
});

// Presença, avisos e edição ao vivo do canvas do projeto
export const acompanharCanvas =
  ({ canvasTempoReal }: Dependencias) =>
  (
    projetoId: number,
    usuarioId: number,
    ouvintes: OuvintesDoCanvasOutputDto
  ): SessaoDoCanvasOutputDto => {
    const sessao = canvasTempoReal.acompanhar(projetoId, usuarioId, {
      aoMudarParticipantes: (participantes) =>
        ouvintes.aoMudarParticipantes(
          participantes.map(toParticipanteDoCanvasOutputDto)
        ),
      aoSalvar: ouvintes.aoSalvar,
      aoAlterarEntidade: ouvintes.aoAlterarEntidade,
      aoMoverCursor: ({ usuarioId: autor, ponto }) =>
        ouvintes.aoMoverCursor({
          usuarioId: autor,
          ponto: ponto && { x: ponto.x, y: ponto.y },
        }),
      aoMoverNos: ({ usuarioId: autor, posicoes }) =>
        ouvintes.aoMoverNos({
          usuarioId: autor,
          posicoes: posicoes.map(toPosicaoDeNoOutputDto),
        }),
    });

    return {
      parar: sessao.parar,
      enviarCursor: (ponto) =>
        sessao.enviarCursor(ponto && { x: ponto.x, y: ponto.y }),
      enviarPosicoes: (posicoes) =>
        sessao.enviarPosicoes(posicoes.map(toPosicaoDeNo)),
    };
  };
