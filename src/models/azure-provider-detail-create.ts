import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azureScopeConfigurationInputSchema,
  type AzureScopeConfigurationInput,
} from "./azure-scope-configuration-input.js";

export type AzureProviderDetailCreate = {
  /** The ARN of the Amazon Web Services Config connector to associate with this connector. */
  awsConfigConnectorArn: string;
  scopeConfiguration: AzureScopeConfigurationInput;
  /** The Azure regions to scan. */
  azureRegions: string[];
  /**
   * Specifies whether to automatically install the VM scanner on connected Azure resources.
   * Defaults to true.
   */
  autoInstallVmScanner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const azureProviderDetailCreateSchema: Schema<AzureProviderDetailCreate> =
  s.object<AzureProviderDetailCreate>(
    {
      awsConfigConnectorArn: s.string(),
      scopeConfiguration: azureScopeConfigurationInputSchema,
      azureRegions: s.array(s.string()),
      autoInstallVmScanner: s.optional(s.boolean()),
      _keysMap: {
        autoInstallVmScanner: "autoInstallVMScanner",
      },
    },
    { additionalProperties: s.json() },
  );
