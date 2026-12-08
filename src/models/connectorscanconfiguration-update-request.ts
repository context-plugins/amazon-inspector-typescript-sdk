import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorScanConfigurationSchema,
  type ConnectorScanConfiguration,
} from "./connector-scan-configuration.js";

export type ConnectorscanconfigurationUpdateRequest = {
  /** The ARN of the Amazon Web Services Config connector. */
  awsConfigConnectorArn: string;
  scanConfiguration: ConnectorScanConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorscanconfigurationUpdateRequestSchema: Schema<ConnectorscanconfigurationUpdateRequest> =
  s.object<ConnectorscanconfigurationUpdateRequest>(
    {
      awsConfigConnectorArn: s.string(),
      scanConfiguration: connectorScanConfigurationSchema,
    },
    { additionalProperties: s.json() },
  );
