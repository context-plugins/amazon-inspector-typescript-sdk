import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { ruleSetCategorySchema, type RuleSetCategory } from "./rule-set-category.js";

export type ProjectPeriodicScanConfiguration = {
  /** The schedule expression for periodic scans, in cron format, applied to the project. */
  frequencyExpression?: string;
  /** The categories of security rules applied during periodic scans for the project. */
  ruleSetCategories?: RuleSetCategory[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const projectPeriodicScanConfigurationSchema: Schema<ProjectPeriodicScanConfiguration> =
  s.object<ProjectPeriodicScanConfiguration>(
    {
      frequencyExpression: s.optional(s.string()),
      ruleSetCategories: s.optional(s.array(s.lazy(() => ruleSetCategorySchema))),
    },
    { additionalProperties: s.json() },
  );
