import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRangeFilter = {
  /** The port number the port range begins at. */
  beginInclusive?: number;
  /** The port number the port range ends at. */
  endInclusive?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeFilterSchema: Schema<PortRangeFilter> = s.object<PortRangeFilter>(
  {
    beginInclusive: s.optional(s.int()),
    endInclusive: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
