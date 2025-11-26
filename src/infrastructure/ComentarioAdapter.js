import * as TarefaAdapter from './TarefaAdapter';
import * as UserAdapter from './UserAdapter';

/**
 * @param {Object} dto
 * @returns {import('../domain-model/Comentario').Comentario}
 */
export const toDomain = (dto) => ({
  id: dto.id,
  tarefaId: dto.tarefa_id,
  userId: dto.user_id,
  conteudo: dto.conteudo,
  createdAt: dto.created_at,
  updatedAt: dto.updated_at,
  tarefa: dto.tarefa ? TarefaAdapter.toDomain(dto.tarefa) : undefined,
  user: dto.user ? UserAdapter.toDomain(dto.user) : undefined,
});

/**
 * @param {import('../domain-model/Comentario').Comentario} domain
 * @returns {Object}
 */
export const toDto = (domain) => ({
  tarefa_id: domain.tarefaId,
  user_id: domain.userId,
  conteudo: domain.conteudo,
});

/**
 * @param {Array<Object>} dtos
 * @returns {Array<import('../domain-model/Comentario').Comentario>}
 */
export const toDomainArray = (dtos) => dtos.map(toDomain);
