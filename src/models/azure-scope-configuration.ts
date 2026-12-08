import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeConfigurationSchema, type ScopeConfiguration } from "./scope-configuration.js";

export type AzureScopeConfiguration = {
  vmScanning?: ScopeConfiguration;
  containerImageScanning?: ScopeConfiguration;
  serverlessScanning?: ScopeConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azureScopeConfigurationSchema: Schema<AzureScopeConfiguration> =
  s.object<AzureScopeConfiguration>(
    {
      vmScanning: s.optional(s.lazy(() => scopeConfigurationSchema)),
      containerImageScanning: s.optional(s.lazy(() => scopeConfigurationSchema)),
      serverlessScanning: s.optional(s.lazy(() => scopeConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
