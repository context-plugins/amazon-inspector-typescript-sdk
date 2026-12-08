import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ComputePlatform = {
  /** The compute platform vendor. */
  vendor?: string;
  /** The compute platform product. */
  product?: string;
  /** The compute platform version. */
  version?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const computePlatformSchema: Schema<ComputePlatform> = s.object<ComputePlatform>(
  {
    vendor: s.optional(s.string()),
    product: s.optional(s.string()),
    version: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
