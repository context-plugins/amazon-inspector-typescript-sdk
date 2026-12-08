import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";

export type FiltersCreateRequest = {
  /** Defines the action that is to be applied to the findings that match the filter. */
  action: string;
  /** A description of the filter. */
  description?: string;
  filterCriteria: FilterCriteria;
  /**
   * The name of the filter. Minimum length of 3. Maximum length of 64. Valid characters include
   * alphanumeric characters, dot (.), underscore (_), and dash (-). Spaces are not allowed.
   */
  name: string;
  /** A list of tags for the filter. */
  tags?: Record<string, string>;
  /** The reason for creating the filter. */
  reason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filtersCreateRequestSchema: Schema<FiltersCreateRequest> = s.object<FiltersCreateRequest>(
  {
    action: s.string(),
    description: s.optional(s.string()),
    filterCriteria: filterCriteriaSchema,
    name: s.string(),
    tags: s.optional(s.record(s.string(), s.string())),
    reason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
