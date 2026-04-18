import type { StatusRepository } from "./StatusRepository";

type Dependencies = { statusRepository: StatusRepository };

export type StatusService = {
  findStatus: StatusRepository["findStatus"];
  getStatusById: StatusRepository["getStatusById"];
  createStatus: StatusRepository["createStatus"];
  updateStatusById: StatusRepository["updateStatusById"];
  deleteStatusById: StatusRepository["deleteStatusById"];
};

const StatusServiceFactory = ({ statusRepository }: Dependencies): StatusService => ({
  ...statusRepository,
});

export default StatusServiceFactory;
