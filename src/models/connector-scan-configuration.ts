import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  connectorContainerImageScanConfigurationSchema,
  type ConnectorContainerImageScanConfiguration,
} from "./connector-container-image-scan-configuration.js";

export type ConnectorScanConfiguration = {
  containerImageScanning?: ConnectorContainerImageScanConfiguration;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorScanConfigurationSchema: Schema<ConnectorScanConfiguration> =
  s.object<ConnectorScanConfiguration>(
    {
      containerImageScanning: s.optional(s.lazy(() => connectorContainerImageScanConfigurationSchema)),
    },
    { additionalProperties: s.json() },
  );
