import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";

export type FiltersUpdateRequest = {
  /** Specifies the action that is to be applied to the findings that match the filter. */
  action?: string;
  /** A description of the filter. */
  description?: string;
  filterCriteria?: FilterCriteria;
  /** The name of the filter. */
  name?: string;
  /** The Amazon Resource Number (ARN) of the filter to update. */
  filterArn: string;
  /** The reason the filter was updated. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersUpdateRequestSchema: Schema<FiltersUpdateRequest> = s.object<FiltersUpdateRequest>(
  {
    action: s.optional(s.string()),
    description: s.optional(s.string()),
    filterCriteria: s.optional(s.lazy(() => filterCriteriaSchema)),
    name: s.optional(s.string()),
    filterArn: s.string(),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
