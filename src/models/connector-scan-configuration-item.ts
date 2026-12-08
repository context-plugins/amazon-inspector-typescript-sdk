import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorScanConfigurationSchema,
  type ConnectorScanConfiguration,
} from "./connector-scan-configuration.js";

export type ConnectorScanConfigurationItem = {
  /** The ARN of the Amazon Web Services Config connector. */
  awsConfigConnectorArn: string;
  /** The list of connector ARNs associated with this Amazon Web Services Config connector. */
  connectorArns: string[];
  scanConfiguration: ConnectorScanConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorScanConfigurationItemSchema: Schema<ConnectorScanConfigurationItem> =
  s.object<ConnectorScanConfigurationItem>(
    {
      awsConfigConnectorArn: s.string(),
      connectorArns: s.array(s.string()),
      scanConfiguration: connectorScanConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
