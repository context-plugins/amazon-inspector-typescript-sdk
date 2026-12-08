import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeTypeSchema, type ScopeType } from "./scope-type.js";

export type ScopeConfigurationInput = {
  /**
   * The type of scope. Valid values are TENANT, which scans all resources in the Azure tenant, and
   * SUBSCRIPTION, which scans only the resources in the specified Azure subscriptions.
   */
  scopeType: ScopeType;
  /** The list of scope values. For subscription-level scope, these are Azure subscription IDs. */
  scopeValues?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeConfigurationInputSchema: Schema<ScopeConfigurationInput> =
  s.object<ScopeConfigurationInput>(
    {
      scopeType: scopeTypeSchema,
      scopeValues: s.optional(s.array(s.string())),
    },
    { additionalProperties: s.json() },
  );
