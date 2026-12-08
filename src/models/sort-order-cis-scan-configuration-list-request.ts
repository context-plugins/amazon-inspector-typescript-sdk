import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan configuration sort order order. */
export const SortOrderCisScanConfigurationListRequest = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortOrderCisScanConfigurationListRequest =
  | (typeof SortOrderCisScanConfigurationListRequest)[keyof typeof SortOrderCisScanConfigurationListRequest]
  | (string & {});

export const sortOrderCisScanConfigurationListRequestSchema: EnumSchema<SortOrderCisScanConfigurationListRequest> =
  s.enumOf<SortOrderCisScanConfigurationListRequest>(SortOrderCisScanConfigurationListRequest);
