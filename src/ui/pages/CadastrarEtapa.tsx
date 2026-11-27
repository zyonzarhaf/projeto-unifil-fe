import {
  Box,
  Button,
  Container,
  Grid,
  Group,
  NumberInput,
  Paper,
  Stack,
  Text,
  TextInput,
  Title,
} from "@mantine/core";
import { schemaResolver, useForm } from "@mantine/form";
import { useCallback, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import { BreadCrumbs } from "@/ui/components/BreadCrumbs";
import { InfiniteSelect } from "@/ui/components/InfiniteSelect";
import { useEtapa } from "@/ui/hooks/useEtapa";
import { useInicio } from "@/ui/hooks/useInicio";
import { EtapaFormPresenter } from "@/ui/presenters/EtapaFormPresenter";
import { toInfiniteScroll } from "@/ui/utils/toInfiniteScroll";

import { etapa as etapaSchema } from "../schemas/etapa";

export const CadastrarEtapa = () => {
  const inicio = useInicio();
  const { id } = useParams();

  const [searchMetodologias, setSearchMetodologias] = useState("");

  const {
    etapa,
    metodologiasInfinite,
    createEtapaMutation,
    updateEtapaMutation,
  } = useEtapa({
    id,
    etapa: { enabled: !!id },
    metodologiasInfinite: {
      enabled: true,
      consulta: { filtros: { descricao: searchMetodologias || undefined } },
    },
  });

  const { form: initialValues, selectOptions } = EtapaFormPresenter({
    etapa: etapa.data?.items[0],
    metodologias: metodologiasInfinite.data,
  });

  const form = useForm({
    initialValues,
    validate: schemaResolver(etapaSchema),
    validateInputOnBlur: true,
  });

  useEffect(() => {
    if (id && etapa.data?.items[0]) {
      form.setValues(initialValues);
    }

    return () => {
      form.reset();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [etapa.data, id]);

  const submit = useCallback(
    async (formData: typeof initialValues) => {
      const parsed = etapaSchema.parse(formData);

      if (id) {
        await updateEtapaMutation.mutateAsync({ id, form: parsed });
        return;
      }

      await createEtapaMutation.mutateAsync(parsed);
    },
    [id, createEtapaMutation, updateEtapaMutation]
  );

  const metodologiasInfiniteScroll = toInfiniteScroll(metodologiasInfinite);
  const navigate = useNavigate();

  const links = [
    inicio,
    { url: "/etapas", label: "Listar Etapas" },
    {
      url: id ? `/etapas/${id}/editar` : "/etapas/nova",
      label: id ? "Editar" : "Cadastrar",
    },
  ];

  return (
    <Container fluid>
      <Group wrap="wrap" mb="lg">
        <Box>
          <BreadCrumbs links={links} />
          <Title order={3}>{id ? "Editar" : "Cadastrar"} Etapa</Title>
          <Text c="dimmed">{id ? "Editar" : "Cadastrar nova"} etapa</Text>
        </Box>
      </Group>
      <Paper p="xl" mt="lg">
        <form
          onSubmit={form.onSubmit(async (formData) => {
            await submit(formData);
            navigate("/etapas");
          })}
        >
          <Stack gap="md">
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <TextInput
                  required
                  label="Descrição"
                  placeholder="Ex: Sprint Planning"
                  {...form.getInputProps("descricao")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <InfiniteSelect
                  required
                  label="Metodologia"
                  placeholder="(Selecione)"
                  data={selectOptions.metodologias}
                  onSearchChange={setSearchMetodologias}
                  infiniteScroll={metodologiasInfiniteScroll}
                  {...form.getInputProps("metodologiaId")}
                />
              </Grid.Col>
            </Grid>
            <Grid>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <NumberInput
                  label="Duração (dias)"
                  placeholder="Ex: 14"
                  allowNegative={false}
                  {...form.getInputProps("duracao")}
                />
              </Grid.Col>
              <Grid.Col span={{ base: 12, sm: 6 }}>
                <NumberInput
                  label="Ordem"
                  placeholder="Ex: 1"
                  allowNegative={false}
                  {...form.getInputProps("ordem")}
                />
              </Grid.Col>
            </Grid>

            <Group justify="flex-end" mt="xl">
              <Button
                variant="light"
                onClick={form.reset}
                disabled={form.submitting}
              >
                Apagar Tudo
              </Button>

              {!id && (
                <Button
                  variant="outline"
                  loading={form.submitting}
                  onClick={() =>
                    form.onSubmit(async (formData) => {
                      await submit(formData);
                      form.reset();
                    })()
                  }
                >
                  Salvar e Continuar
                </Button>
              )}

              <Button type="submit" loading={form.submitting}>
                {id ? "Atualizar" : "Salvar e Sair"}
              </Button>
            </Group>
          </Stack>
        </form>
      </Paper>
    </Container>
  );
};
