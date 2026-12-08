import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PortRange = {
  /** The beginning port in a port range. */
  begin: number;
  /** The ending port in a port range. */
  end: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const portRangeSchema: Schema<PortRange> = s.object<PortRange>(
  {
    begin: s.int(),
    end: s.int(),
  },
  { additionalProperties: s.json() },
);
