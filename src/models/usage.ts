import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Usage = {
  /** The type scan. */
  type?: string;
  /** The total of usage. */
  total?: number;
  /** The estimated monthly cost of Amazon Inspector. */
  estimatedMonthlyCost?: number;
  /** The currency type used when calculating usage data. */
  currency?: string;
  /** The cloud provider associated with the usage information. */
  cloudProvider?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usageSchema: Schema<Usage> = s.object<Usage>(
  {
    type: s.optional(s.string()),
    total: s.optional(s.float64()),
    estimatedMonthlyCost: s.optional(s.float64()),
    currency: s.optional(s.string()),
    cloudProvider: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
