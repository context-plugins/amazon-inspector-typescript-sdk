import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { scopeConfigurationInputSchema, type ScopeConfigurationInput } from "./scope-configuration-input.js";

export type AzureScopeConfigurationInput = {
  vmScanning?: ScopeConfigurationInput;
  containerImageScanning?: ScopeConfigurationInput;
  serverlessScanning?: ScopeConfigurationInput;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azureScopeConfigurationInputSchema: Schema<AzureScopeConfigurationInput> =
  s.object<AzureScopeConfigurationInput>(
    {
      vmScanning: s.optional(s.lazy(() => scopeConfigurationInputSchema)),
      containerImageScanning: s.optional(s.lazy(() => scopeConfigurationInputSchema)),
      serverlessScanning: s.optional(s.lazy(() => scopeConfigurationInputSchema)),
    },
    { additionalProperties: s.json() },
  );
