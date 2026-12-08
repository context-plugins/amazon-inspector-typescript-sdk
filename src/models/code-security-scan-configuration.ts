import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  continuousIntegrationScanConfigurationSchema,
  type ContinuousIntegrationScanConfiguration,
} from "./continuous-integration-scan-configuration.js";
import {
  periodicScanConfigurationSchema,
  type PeriodicScanConfiguration,
} from "./periodic-scan-configuration.js";
import { ruleSetCategorySchema, type RuleSetCategory } from "./rule-set-category.js";

export type CodeSecurityScanConfiguration = {
  periodicScanConfiguration?: PeriodicScanConfiguration;
  continuousIntegrationScanConfiguration?: ContinuousIntegrationScanConfiguration;
  /** The categories of security rules to be applied during the scan. */
  ruleSetCategories: RuleSetCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSecurityScanConfigurationSchema: Schema<CodeSecurityScanConfiguration> =
  s.object<CodeSecurityScanConfiguration>(
    {
      periodicScanConfiguration: s.optional(s.lazy(() => periodicScanConfigurationSchema)),
      continuousIntegrationScanConfiguration: s.optional(
        s.lazy(() => continuousIntegrationScanConfigurationSchema),
      ),
      ruleSetCategories: s.array(s.lazy(() => ruleSetCategorySchema)),
    },
    { additionalProperties: s.json() },
  );
