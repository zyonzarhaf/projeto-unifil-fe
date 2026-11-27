import type { CanonicalResponse } from "@/core/application-services/types";

export const toCanonicalResponse = <TDataModel, TDomain>(
  { items, pagination }: CanonicalResponse<unknown>,
  toDomain: (dataModel: TDataModel) => TDomain
): CanonicalResponse<TDomain> => ({
  items: (items as TDataModel[]).map(toDomain),
  ...(pagination && { pagination }),
});
