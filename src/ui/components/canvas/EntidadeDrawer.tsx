import { Drawer, Text } from "@mantine/core";

import { DescricaoDoCanvasForm } from "./DescricaoDoCanvasForm";
import { entidadesDoCanvas } from "./entidades";
import { EtapaDoCanvasForm } from "./EtapaDoCanvasForm";
import { ProjetoDoCanvasForm } from "./ProjetoDoCanvasForm";
import { TarefaDoCanvasForm } from "./TarefaDoCanvasForm";
import type { AlvoDoFormulario, ResultadoDoFormulario } from "./types";
import { UsuarioDoCanvasForm } from "./UsuarioDoCanvasForm";

type Props = {
  alvo: AlvoDoFormulario | null;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onClose: () => void;
};

const titulo = (alvo: AlvoDoFormulario) =>
  `${alvo.id === null && !alvo.formulario ? "Nova entidade" : "Editar"}: ${
    entidadesDoCanvas[alvo.entidade].rotulo
  }`;

// Cria ou edita a entidade do nó; a gravação acontece ao salvar o canvas
export const EntidadeDrawer = ({ alvo, onConfirmar, onClose }: Props) => (
  <Drawer
    opened={alvo !== null}
    onClose={onClose}
    title={alvo && titulo(alvo)}
    position="right"
    size="md"
  >
    <Text size="sm" c="dimmed" mb="md">
      As alterações são gravadas ao salvar o canvas.
    </Text>
    {alvo?.entidade === "tarefa" && (
      <TarefaDoCanvasForm
        id={alvo.id}
        formulario={alvo.formulario}
        onConfirmar={onConfirmar}
        onCancelar={onClose}
      />
    )}
    {alvo?.entidade === "etapa" && (
      <EtapaDoCanvasForm
        id={alvo.id}
        formulario={alvo.formulario}
        ordem={alvo.ordem}
        onConfirmar={onConfirmar}
        onCancelar={onClose}
      />
    )}
    {(alvo?.entidade === "metodologia" ||
      alvo?.entidade === "papel" ||
      alvo?.entidade === "status") && (
      <DescricaoDoCanvasForm
        entidade={alvo.entidade}
        id={alvo.id}
        formulario={alvo.formulario}
        onConfirmar={onConfirmar}
        onCancelar={onClose}
      />
    )}
    {alvo?.entidade === "projeto" && (
      <ProjetoDoCanvasForm
        id={alvo.id}
        formulario={alvo.formulario}
        onConfirmar={onConfirmar}
        onCancelar={onClose}
      />
    )}
    {alvo?.entidade === "usuario" && (
      <UsuarioDoCanvasForm
        id={alvo.id}
        formulario={alvo.formulario}
        onConfirmar={onConfirmar}
        onCancelar={onClose}
      />
    )}
  </Drawer>
);
