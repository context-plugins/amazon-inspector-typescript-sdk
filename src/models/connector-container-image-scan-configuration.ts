import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ConnectorContainerImageScanConfiguration = {
  /**
   * The amount of time after a container image is pushed to a repository during which Amazon
   * Inspector continues to rescan the image for vulnerabilities. Valid values are LIFETIME, DAYS_3,
   * DAYS_7, DAYS_14, DAYS_30, DAYS_60, DAYS_90, and DAYS_180.
   */
  pushDuration?: string;
  /**
   * The amount of time after a container image is last pulled from a repository during which Amazon
   * Inspector continues to rescan the image for vulnerabilities. Valid values are DAYS_3, DAYS_7,
   * DAYS_14, DAYS_30, DAYS_60, DAYS_90, and DAYS_180.
   */
  pullDuration?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const connectorContainerImageScanConfigurationSchema: Schema<ConnectorContainerImageScanConfiguration> =
  s.object<ConnectorContainerImageScanConfiguration>(
    {
      pushDuration: s.optional(s.string()),
      pullDuration: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
