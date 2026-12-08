import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { filterCriteriaSchema, type FilterCriteria } from "./filter-criteria.js";

export type Filter = {
  /** The Amazon Resource Number (ARN) associated with this filter. */
  arn: string;
  /** The Amazon Web Services account ID of the account that created the filter. */
  ownerId: string;
  /** The name of the filter. */
  name: string;
  criteria: FilterCriteria;
  /** The action that is to be applied to the findings that match the filter. */
  action: string;
  /** The date and time this filter was created at. */
  createdAt: Date;
  /** The date and time the filter was last updated at. */
  updatedAt: Date;
  /** A description of the filter. */
  description?: string;
  /** The reason for the filter. */
  reason?: string;
  /** The tags attached to the filter. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterSchema: Schema<Filter> = s.object<Filter>(
  {
    arn: s.string(),
    ownerId: s.string(),
    name: s.string(),
    criteria: filterCriteriaSchema,
    action: s.string(),
    createdAt: s.dateTime(),
    updatedAt: s.dateTime(),
    description: s.optional(s.string()),
    reason: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
  },
  { additionalProperties: s.json() },
);
