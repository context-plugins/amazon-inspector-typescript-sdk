import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  continuousIntegrationScanSupportedEventSchema,
  type ContinuousIntegrationScanSupportedEvent,
} from "./continuous-integration-scan-supported-event.js";
import { periodicScanFrequencySchema, type PeriodicScanFrequency } from "./periodic-scan-frequency.js";
import { ruleSetCategorySchema, type RuleSetCategory } from "./rule-set-category.js";
import { scopeSettingsSchema, type ScopeSettings } from "./scope-settings.js";

export type CodeSecurityScanConfigurationSummary = {
  /** The Amazon Resource Name (ARN) of the scan configuration. */
  scanConfigurationArn: string;
  /** The name of the scan configuration. */
  name: string;
  /** The Amazon Web Services account ID that owns the scan configuration. */
  ownerAccountId: string;
  /** The frequency at which periodic scans are performed. */
  periodicScanFrequency?: PeriodicScanFrequency;
  /** The schedule expression for periodic scans, in cron format. */
  frequencyExpression?: string;
  /** The repository events that trigger continuous integration scans. */
  continuousIntegrationScanSupportedEvents?: ContinuousIntegrationScanSupportedEvent[];
  /** The categories of security rules applied during the scan. */
  ruleSetCategories: RuleSetCategory[];
  scopeSettings?: ScopeSettings;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSecurityScanConfigurationSummarySchema: Schema<CodeSecurityScanConfigurationSummary> =
  s.object<CodeSecurityScanConfigurationSummary>(
    {
      scanConfigurationArn: s.string(),
      name: s.string(),
      ownerAccountId: s.string(),
      periodicScanFrequency: s.optional(s.lazy(() => periodicScanFrequencySchema)),
      frequencyExpression: s.optional(s.string()),
      continuousIntegrationScanSupportedEvents: s.optional(
        s.array(s.lazy(() => continuousIntegrationScanSupportedEventSchema)),
      ),
      ruleSetCategories: s.array(s.lazy(() => ruleSetCategorySchema)),
      scopeSettings: s.optional(s.lazy(() => scopeSettingsSchema)),
    },
    { additionalProperties: s.json() },
  );
