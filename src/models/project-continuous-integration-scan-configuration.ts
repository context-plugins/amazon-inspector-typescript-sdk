import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSetCategorySchema, type RuleSetCategory } from "./rule-set-category.js";
import {
  supportedEventInspector2CoverageApiSchema,
  type SupportedEventInspector2CoverageApi,
} from "./supported-event-inspector2-coverage-api.js";

export type ProjectContinuousIntegrationScanConfiguration = {
  /** The repository event that triggers continuous integration scans for the project. */
  supportedEvent?: SupportedEventInspector2CoverageApi;
  /**
   * The categories of security rules applied during continuous integration scans for the project.
   */
  ruleSetCategories?: RuleSetCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectContinuousIntegrationScanConfigurationSchema: Schema<ProjectContinuousIntegrationScanConfiguration> =
  s.object<ProjectContinuousIntegrationScanConfiguration>(
    {
      supportedEvent: s.optional(s.lazy(() => supportedEventInspector2CoverageApiSchema)),
      ruleSetCategories: s.optional(s.array(s.lazy(() => ruleSetCategorySchema))),
    },
    { additionalProperties: s.json() },
  );
