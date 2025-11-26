import { ApplicationService } from './ApplicationService';
import {
  AxiosStatusRepository,
  AxiosMetodologiaRepository,
  AxiosPapelRepository,
  AxiosProjetoRepository,
  AxiosEtapaRepository,
  AxiosTarefaRepository,
  AxiosComentarioRepository,
} from '../infrastructure';

export const applicationService = new ApplicationService(
  new AxiosStatusRepository(),
  new AxiosMetodologiaRepository(),
  new AxiosPapelRepository(),
  new AxiosProjetoRepository(),
  new AxiosEtapaRepository(),
  new AxiosTarefaRepository(),
  new AxiosComentarioRepository()
);
