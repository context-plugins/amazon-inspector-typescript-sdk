import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scans sort order. */
export const SortOrderCisScanListRequest = {
  Asc: "ASC",
  Desc: "DESC",
} as const;
export type SortOrderCisScanListRequest =
  | (typeof SortOrderCisScanListRequest)[keyof typeof SortOrderCisScanListRequest]
  | (string & {});

export const sortOrderCisScanListRequestSchema: EnumSchema<SortOrderCisScanListRequest> =
  s.enumOf<SortOrderCisScanListRequest>(SortOrderCisScanListRequest);
