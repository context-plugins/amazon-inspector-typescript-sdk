import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { azureScopeConfigurationSchema, type AzureScopeConfiguration } from "./azure-scope-configuration.js";
import { connectorHealthSchema, type ConnectorHealth } from "./connector-health.js";
import { enablementStatusSchema, type EnablementStatus } from "./enablement-status.js";

export type Connector = {
  /** The Amazon Resource Name (ARN) of the connector. */
  connectorArn: string;
  /** The name of the connector. */
  name?: string;
  /** A description of the connector. */
  description?: string;
  /** The cloud provider for the connector. @default "AZURE" */
  provider?: "AZURE";
  /**
   * The enablement status of the connector, which indicates whether the connector is active and
   * scanning resources.
   */
  enablementStatus?: EnablementStatus;
  /** Additional information about the current enablement status of the connector. */
  enablementStatusReason?: string;
  health?: ConnectorHealth;
  /** The date and time when the connector was created. */
  createdAt: string;
  /** The date and time when the connector was last updated. */
  updatedAt: string;
  /** The Azure regions configured for the connector. */
  azureRegions?: string[];
  /** The ARN of the Amazon Web Services Config connector associated with this connector. */
  awsConfigConnectorArn?: string;
  scopeConfiguration?: AzureScopeConfiguration;
  /** The tags associated with the connector. */
  tags?: Record<string, string>;
  /** Specifies whether the VM scanner is automatically installed on connected resources. */
  autoInstallVmScanner?: boolean;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorSchema: Schema<Connector> = s.object<Connector>(
  {
    connectorArn: s.string(),
    name: s.optional(s.string()),
    description: s.optional(s.string()),
    provider: s.defaulted(s.literal("AZURE"), "AZURE"),
    enablementStatus: s.optional(s.lazy(() => enablementStatusSchema)),
    enablementStatusReason: s.optional(s.string()),
    health: s.optional(s.lazy(() => connectorHealthSchema)),
    createdAt: s.string(),
    updatedAt: s.string(),
    azureRegions: s.optional(s.array(s.string())),
    awsConfigConnectorArn: s.optional(s.string()),
    scopeConfiguration: s.optional(s.lazy(() => azureScopeConfigurationSchema)),
    tags: s.optional(s.record(s.string(), s.string())),
    autoInstallVmScanner: s.optional(s.boolean()),
    _keysMap: {
      autoInstallVmScanner: "autoInstallVMScanner",
    },
  },
  { additionalProperties: s.json() },
);
