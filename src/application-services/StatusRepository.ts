import type { Status } from "@/domain-model";
import type { StatusCreationDto } from "@/infrastructure/StatusCreationDto";
import type { CanonicalResponse } from "@/types";

export type StatusRepository = {
  findStatus: (params?: Record<string, unknown>, options?: { signal?: AbortSignal }) => Promise<CanonicalResponse<Status>>;
  getStatusById: (id: number) => Promise<CanonicalResponse<Status>>;
  createStatus: (dto: StatusCreationDto) => Promise<CanonicalResponse<Status>>;
  updateStatusById: (id: number, dto: Partial<StatusCreationDto>) => Promise<CanonicalResponse<Status>>;
  deleteStatusById: (id: number) => Promise<void>;
};
