import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** The CIS scan configuration sort by order. */
export const SortByCisScanConfigurationListRequest = {
  ScanName: "SCAN_NAME",
  ScanConfigurationArn: "SCAN_CONFIGURATION_ARN",
} as const;
export type SortByCisScanConfigurationListRequest =
  | (typeof SortByCisScanConfigurationListRequest)[keyof typeof SortByCisScanConfigurationListRequest]
  | (string & {});

export const sortByCisScanConfigurationListRequestSchema: EnumSchema<SortByCisScanConfigurationListRequest> =
  s.enumOf<SortByCisScanConfigurationListRequest>(SortByCisScanConfigurationListRequest);
