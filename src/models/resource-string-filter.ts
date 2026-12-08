import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ResourceStringFilter = {
  /** The filter's comparison. */
  comparison: string;
  /** The filter's value. */
  value: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceStringFilterSchema: Schema<ResourceStringFilter> = s.object<ResourceStringFilter>(
  {
    comparison: s.string(),
    value: s.string(),
  },
  { additionalProperties: s.json() },
);
