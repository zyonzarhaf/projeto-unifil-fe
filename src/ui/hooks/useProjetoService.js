import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosMetodologiaRepository,
  AxiosProjetoRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const useProjetoService = ({
  projeto = { enabled: false, params: {} },
  projetos = { enabled: false, params: {} },
  status = { enabled: false, params: {} },
  metodologias = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: AxiosMetodologiaRepository(),
      papelRepository: null,
      projetoRepository: AxiosProjetoRepository(),
      etapaRepository: null,
      tarefaRepository: null,
      comentarioRepository: null,
    }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const projetoQuery = useQuery({
    queryKey: ['projeto', id, projeto.params],
    queryFn: () => applicationService.getProjetoById(id),
    enabled: projeto.enabled && !!id,
  });

  const projetosQuery = useQuery({
    queryKey: ['projetos', projetos.params],
    queryFn: () => applicationService.findProjetos(projetos.params),
    enabled: projetos.enabled,
  });

  const createProjetoMutation = useMutation({
    mutationFn: (payload) => applicationService.createProjeto(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Projetos',
        message: 'Projeto criado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['projetos'] });
      navigate('/projetos');
    },
    onError: (error) => {
      notifications.show({
        title: 'Projetos',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateProjetoMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateProjetoById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Projetos',
        message: 'Projeto atualizado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['projetos'] });
      navigate('/projetos');
    },
    onError: (error) => {
      notifications.show({
        title: 'Projetos',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteProjetoMutation = useMutation({
    mutationFn: (id) => applicationService.deleteProjetoById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Projetos',
        message: 'Projeto removido com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['projetos'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Projetos',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const metodologiasQuery = useQuery({
    queryKey: ['metodologias', metodologias.params],
    queryFn: () => applicationService.findMetodologias(metodologias.params),
    enabled: metodologias.enabled,
  });

  const statusQuery = useQuery({
    queryKey: ['status', status.params],
    queryFn: () => applicationService.findStatus(status.params),
    enabled: status.enabled,
  });

  return {
    projeto: {
      data: projetoQuery.data || null,
      error: projetoQuery.error,
      isError: projetoQuery.isError,
      isPending: projetoQuery.isPending,
      status: statusQuery.data?.data || [],
      metodologias: metodologiasQuery.data?.data || [],
    },
    projetos: {
      data: projetosQuery.data?.data || [],
      error: projetosQuery.error,
      isError: projetosQuery.isError,
      isPending: projetosQuery.isPending,
      metadata: projetosQuery.data?.metadata || null,
    },
    createProjetoMutation,
    updateProjetoMutation,
    deleteProjetoMutation,
  };
};

export default useProjetoService;
