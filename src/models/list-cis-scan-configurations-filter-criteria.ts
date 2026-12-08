import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cisStringFilterSchema, type CisStringFilter } from "./cis-string-filter.js";
import { tagFilterSchema, type TagFilter } from "./tag-filter.js";

export type ListCisScanConfigurationsFilterCriteria = {
  /** The list of scan name filters. */
  scanNameFilters?: CisStringFilter[];
  /** The list of target resource tag filters. */
  targetResourceTagFilters?: TagFilter[];
  /** The list of scan configuration ARN filters. */
  scanConfigurationArnFilters?: CisStringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const listCisScanConfigurationsFilterCriteriaSchema: Schema<ListCisScanConfigurationsFilterCriteria> =
  s.object<ListCisScanConfigurationsFilterCriteria>(
    {
      scanNameFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
      targetResourceTagFilters: s.optional(s.array(s.lazy(() => tagFilterSchema))),
      scanConfigurationArnFilters: s.optional(s.array(s.lazy(() => cisStringFilterSchema))),
    },
    { additionalProperties: s.json() },
  );
