import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeTypeSchema, type ScopeType } from "./scope-type.js";
import {
  stateInspector2ConnectorApiSchema,
  type StateInspector2ConnectorApi,
} from "./state-inspector2-connector-api.js";

export type ScopeConfiguration = {
  /**
   * The type of scope. Valid values are TENANT, which scans all resources in the Azure tenant, and
   * SUBSCRIPTION, which scans only the resources in the specified Azure subscriptions.
   */
  scopeType: ScopeType;
  /** The list of scope values. For subscription-level scope, these are Azure subscription IDs. */
  scopeValues?: string[];
  /** The current state of the scope configuration. */
  state?: StateInspector2ConnectorApi;
  /** The reason for the current state of the scope configuration. */
  stateReason?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeConfigurationSchema: Schema<ScopeConfiguration> = s.object<ScopeConfiguration>(
  {
    scopeType: scopeTypeSchema,
    scopeValues: s.optional(s.array(s.string())),
    state: s.optional(s.lazy(() => stateInspector2ConnectorApiSchema)),
    stateReason: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
