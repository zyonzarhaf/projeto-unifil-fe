import { notifications } from '@mantine/notifications';
import { useQuery, useQueryClient, useMutation } from '@tanstack/react-query';
import { useMemo } from 'react';
import { useNavigate } from 'react-router';

import ApplicationService from '@/application-services/ApplicationService';
import { 
  AxiosComentarioRepository,
  AxiosStatusRepository,
} from '@/infrastructure';

const useComentarioService = ({
  comentario = { enabled: false, params: {} },
  comentarios = { enabled: false, params: {} },
  id = null,
} = {}) => {
  const applicationService = useMemo(
    () => ApplicationService({
      statusRepository: AxiosStatusRepository(),
      metodologiaRepository: null,
      papelRepository: null,
      projetoRepository: null,
      etapaRepository: null,
      tarefaRepository: null,
      comentarioRepository: AxiosComentarioRepository(),
    }),
    []
  );

  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const comentarioQuery = useQuery({
    queryKey: ['comentario', id, comentario.params],
    queryFn: () => applicationService.getComentarioById(id),
    enabled: comentario.enabled && !!id,
  });

  const comentariosQuery = useQuery({
    queryKey: ['comentarios', comentarios.params],
    queryFn: () => applicationService.findComentarios(comentarios.params),
    enabled: comentarios.enabled,
  });

  const createComentarioMutation = useMutation({
    mutationFn: (payload) => applicationService.createComentario(payload),
    onSuccess: () => {
      notifications.show({
        title: 'Comentários',
        message: 'Comentário criado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['comentarios'] });
      navigate('/comentarios');
    },
    onError: (error) => {
      notifications.show({
        title: 'Comentários',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const updateComentarioMutation = useMutation({
    mutationFn: ({ id, payload }) => applicationService.updateComentarioById(id, payload),
    onSuccess: () => {
      notifications.show({
        title: 'Comentários',
        message: 'Comentário atualizado com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['comentarios'] });
      navigate('/comentarios');
    },
    onError: (error) => {
      notifications.show({
        title: 'Comentários',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  const deleteComentarioMutation = useMutation({
    mutationFn: (id) => applicationService.deleteComentarioById(id),
    onSuccess: () => {
      notifications.show({
        title: 'Comentários',
        message: 'Comentário removido com sucesso!',
        color: 'green',
      });
      queryClient.invalidateQueries({ queryKey: ['comentarios'] });
    },
    onError: (error) => {
      notifications.show({
        title: 'Comentários',
        message: `${error.message}`,
        color: 'red',
      });
    },
  });

  return {
    comentario: {
      data: comentarioQuery.data || null,
      error: comentarioQuery.error,
      isError: comentarioQuery.isError,
      isPending: comentarioQuery.isPending,
    },
    comentarios: {
      data: comentariosQuery.data?.data || [],
      error: comentariosQuery.error,
      isError: comentariosQuery.isError,
      isPending: comentariosQuery.isPending,
      metadata: comentariosQuery.data?.metadata || null,
    },
    createComentarioMutation,
    updateComentarioMutation,
    deleteComentarioMutation,
  };
};

export default useComentarioService;
