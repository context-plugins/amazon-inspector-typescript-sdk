import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { projectSelectionScopeSchema, type ProjectSelectionScope } from "./project-selection-scope.js";

export type ScopeSettings = {
  /**
   * The scope of projects to be selected for scanning within the integrated repositories. Setting
   * the value to ALL applies the scope settings to all existing and future projects imported into
   * Amazon Inspector.
   */
  projectSelectionScope?: ProjectSelectionScope;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const scopeSettingsSchema: Schema<ScopeSettings> = s.object<ScopeSettings>(
  {
    projectSelectionScope: s.optional(s.lazy(() => projectSelectionScopeSchema)),
  },
  { additionalProperties: s.json() },
);
