import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type UpdateEc2DeepInspectionConfigurationResponse = {
  /** The current Amazon Inspector deep inspection custom paths for your account. */
  packagePaths?: string[];
  /** The current Amazon Inspector deep inspection custom paths for the organization. */
  orgPackagePaths?: string[];
  /** The status of Amazon Inspector deep inspection in your account. */
  status?: string;
  /**
   * An error message explaining why new Amazon Inspector deep inspection custom paths could not be
   * added.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const updateEc2DeepInspectionConfigurationResponseSchema: Schema<UpdateEc2DeepInspectionConfigurationResponse> =
  s.object<UpdateEc2DeepInspectionConfigurationResponse>(
    {
      packagePaths: s.optional(s.array(s.string())),
      orgPackagePaths: s.optional(s.array(s.string())),
      status: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
