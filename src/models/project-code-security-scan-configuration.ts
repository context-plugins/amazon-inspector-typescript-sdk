import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  projectContinuousIntegrationScanConfigurationSchema,
  type ProjectContinuousIntegrationScanConfiguration,
} from "./project-continuous-integration-scan-configuration.js";
import {
  projectPeriodicScanConfigurationSchema,
  type ProjectPeriodicScanConfiguration,
} from "./project-periodic-scan-configuration.js";

export type ProjectCodeSecurityScanConfiguration = {
  /** The periodic scan configurations applied to the project. */
  periodicScanConfigurations?: ProjectPeriodicScanConfiguration[];
  /** The continuous integration scan configurations applied to the project. */
  continuousIntegrationScanConfigurations?: ProjectContinuousIntegrationScanConfiguration[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectCodeSecurityScanConfigurationSchema: Schema<ProjectCodeSecurityScanConfiguration> =
  s.object<ProjectCodeSecurityScanConfiguration>(
    {
      periodicScanConfigurations: s.optional(s.array(s.lazy(() => projectPeriodicScanConfigurationSchema))),
      continuousIntegrationScanConfigurations: s.optional(
        s.array(s.lazy(() => projectContinuousIntegrationScanConfigurationSchema)),
      ),
    },
    { additionalProperties: s.json() },
  );
