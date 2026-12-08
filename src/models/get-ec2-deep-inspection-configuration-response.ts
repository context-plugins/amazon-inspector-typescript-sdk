import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type GetEc2DeepInspectionConfigurationResponse = {
  /** The Amazon Inspector deep inspection custom paths for your account. */
  packagePaths?: string[];
  /** The Amazon Inspector deep inspection custom paths for your organization. */
  orgPackagePaths?: string[];
  /** The activation status of Amazon Inspector deep inspection in your account. */
  status?: string;
  /**
   * An error message explaining why Amazon Inspector deep inspection configurations could not be
   * retrieved for your account.
   */
  errorMessage?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getEc2DeepInspectionConfigurationResponseSchema: Schema<GetEc2DeepInspectionConfigurationResponse> =
  s.object<GetEc2DeepInspectionConfigurationResponse>(
    {
      packagePaths: s.optional(s.array(s.string())),
      orgPackagePaths: s.optional(s.array(s.string())),
      status: s.optional(s.string()),
      errorMessage: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
