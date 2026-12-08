import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type RulesPackage = {
  /** The ARN of the rules package. */
  arn: string;
  /** The name of the rules package. */
  name: string;
  /** The version ID of the rules package. */
  version: string;
  /** The provider of the rules package. */
  provider: string;
  /** The description of the rules package. */
  description?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const rulesPackageSchema: Schema<RulesPackage> = s.object<RulesPackage>(
  {
    arn: s.string(),
    name: s.string(),
    version: s.string(),
    provider: s.string(),
    description: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
