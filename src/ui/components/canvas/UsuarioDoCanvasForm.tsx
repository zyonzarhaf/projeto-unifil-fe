import {
  Button,
  Group,
  Loader,
  PasswordInput,
  Select,
  Stack,
  TextInput,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";

import { useAuth } from "@/ui/context/useAuth";
import { usePermissions } from "@/ui/hooks/usePermissions";
import { useUsuario } from "@/ui/hooks/useUsuario";
import { UsuarioFormPresenter } from "@/ui/presenters/UsuarioFormPresenter";
import { usuario as usuarioSchema } from "@/ui/schemas/usuario";

import type { FormularioPorEntidade, ResultadoDoFormulario } from "./types";

type Formulario = FormularioPorEntidade["usuario"];

type Props = {
  id: number | null;
  formulario?: Formulario | undefined;
  onConfirmar: (resultado: ResultadoDoFormulario) => void;
  onCancelar: () => void;
};

const papelOptions = [
  { value: "administrador", label: "Administrador" },
  { value: "membro", label: "Membro" },
];

// Mesmo mínimo do UsuarioStoreRequest
const tamanhoMinimoDaSenha = 8;

type CamposProps = Omit<Props, "id" | "formulario"> & {
  criando: boolean;
  inicial: Formulario;
};

const Campos = ({ criando, inicial, onConfirmar, onCancelar }: CamposProps) => {
  const { can } = usePermissions();
  const podeAtribuirPapel = can("usuarios.atribuir-papel-administrador");

  const form = useForm({
    initialValues: inicial,
    validate: (values) => ({
      ...schemaResolver(usuarioSchema)(values),
      ...(criando &&
        !values.senha && { senha: "Senha é obrigatória para usuário novo" }),
      ...(values.senha &&
        values.senha.length < tamanhoMinimoDaSenha && {
          senha: `A senha precisa de ao menos ${tamanhoMinimoDaSenha} caracteres`,
        }),
    }),
    validateInputOnBlur: true,
  });

  const confirmar = form.onSubmit((formulario) => {
    const { organizacoesPapeis, ...dados } = usuarioSchema.parse(formulario);
    const nome = [dados.nome, dados.sobrenome].join(" ");

    onConfirmar({
      entidade: "usuario",
      dados: {
        ...dados,
        // Sem a permissão, o backend mantém o papel atual (ou membro)
        ...(podeAtribuirPapel && {
          organizacoesPapeis: organizacoesPapeis.map((op) => ({
            organizacaoId: op.organizacaoId,
            papel: op.papel,
          })),
        }),
      },
      formulario,
      resumo: { titulo: nome, detalhe: dados.email },
    });
  });

  return (
    <form onSubmit={confirmar}>
      <Stack gap="md">
        <Group grow>
          <TextInput required label="Nome" {...form.getInputProps("nome")} />
          <TextInput
            required
            label="Sobrenome"
            {...form.getInputProps("sobrenome")}
          />
        </Group>
        <TextInput
          required
          label="Usuário"
          placeholder="Ex: maria.silva"
          {...form.getInputProps("usuario")}
        />
        <TextInput
          required
          label="E-mail"
          type="email"
          {...form.getInputProps("email")}
        />
        <PasswordInput
          required={criando}
          label="Senha"
          description={criando ? undefined : "Em branco mantém a senha atual"}
          {...form.getInputProps("senha")}
        />
        <PasswordInput
          required={criando}
          label="Confirmação da senha"
          {...form.getInputProps("confirmacaoDaSenha")}
        />
        {podeAtribuirPapel && form.values.organizacoesPapeis.length > 0 && (
          <Select
            label="Papel na organização"
            placeholder="Membro"
            data={papelOptions}
            clearable
            {...form.getInputProps("organizacoesPapeis.0.papel")}
          />
        )}

        <Group justify="flex-end" mt="md">
          <Button variant="light" onClick={onCancelar}>
            Cancelar
          </Button>
          <Button type="submit">Aplicar no canvas</Button>
        </Group>
      </Stack>
    </form>
  );
};

// O canvas é da organização da sessão: o formulário só trata o papel nela
export const UsuarioDoCanvasForm = ({
  id,
  formulario,
  onConfirmar,
  onCancelar,
}: Props) => {
  const { user } = useAuth();
  const { usuario } = useUsuario({
    id: id !== null ? String(id) : undefined,
    usuario: { enabled: id !== null && !formulario },
  });

  const gravado = usuario.data?.items[0];

  if (id !== null && !formulario && !gravado) return <Loader size="sm" />;

  const { form } = UsuarioFormPresenter({
    usuario: gravado,
    organizacaoId: user?.organizacaoId,
  });
  const naSessao = form.organizacoesPapeis.filter(
    (op) => op.organizacaoId === String(user?.organizacaoId)
  );

  return (
    <Campos
      criando={id === null}
      inicial={
        formulario ?? {
          ...form,
          organizacoesPapeis:
            naSessao.length > 0 || user?.organizacaoId == null
              ? naSessao
              : [{ organizacaoId: String(user.organizacaoId), papel: null }],
        }
      }
      onConfirmar={onConfirmar}
      onCancelar={onCancelar}
    />
  );
};
