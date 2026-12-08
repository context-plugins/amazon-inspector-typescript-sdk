import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azureScopeConfigurationInputSchema,
  type AzureScopeConfigurationInput,
} from "./azure-scope-configuration-input.js";

export type AzureProviderDetailUpdate = {
  /** The updated Azure regions to scan. */
  azureRegions?: string[];
  scopeConfiguration?: AzureScopeConfigurationInput;
  /** Specifies whether to automatically install the VM scanner on connected Azure resources. */
  autoInstallVmScanner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azureProviderDetailUpdateSchema: Schema<AzureProviderDetailUpdate> =
  s.object<AzureProviderDetailUpdate>(
    {
      azureRegions: s.optional(s.array(s.string())),
      scopeConfiguration: s.optional(s.lazy(() => azureScopeConfigurationInputSchema)),
      autoInstallVmScanner: s.optional(s.boolean()),
      _keysMap: {
        autoInstallVmScanner: "autoInstallVMScanner",
      },
    },
    { additionalProperties: s.json() },
  );
