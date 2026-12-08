import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SortCriteria = {
  /** The finding detail field by which results are sorted. */
  field: string;
  /** The order by which findings are sorted. */
  sortOrder: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sortCriteriaSchema: Schema<SortCriteria> = s.object<SortCriteria>(
  {
    field: s.string(),
    sortOrder: s.string(),
  },
  { additionalProperties: s.json() },
);
