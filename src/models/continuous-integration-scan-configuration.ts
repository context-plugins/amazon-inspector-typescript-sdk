import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { supportedEventSchema, type SupportedEvent } from "./supported-event.js";

export type ContinuousIntegrationScanConfiguration = {
  /**
   * The repository events that trigger continuous integration scans, such as pull requests or
   * commits.
   */
  supportedEvents: SupportedEvent[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const continuousIntegrationScanConfigurationSchema: Schema<ContinuousIntegrationScanConfiguration> =
  s.object<ContinuousIntegrationScanConfiguration>(
    {
      supportedEvents: s.array(s.lazy(() => supportedEventSchema)),
    },
    { additionalProperties: s.json() },
  );
