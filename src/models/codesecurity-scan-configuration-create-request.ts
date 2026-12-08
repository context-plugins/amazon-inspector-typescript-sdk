import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  codeSecurityScanConfigurationSchema,
  type CodeSecurityScanConfiguration,
} from "./code-security-scan-configuration.js";
import {
  levelInspector2CodesecurityApiSchema,
  type LevelInspector2CodesecurityApi,
} from "./level-inspector2-codesecurity-api.js";
import { scopeSettingsSchema, type ScopeSettings } from "./scope-settings.js";

export type CodesecurityScanConfigurationCreateRequest = {
  /** The name of the scan configuration. */
  name: string;
  /** The security level for the scan configuration. */
  level: LevelInspector2CodesecurityApi;
  configuration: CodeSecurityScanConfiguration;
  scopeSettings?: ScopeSettings;
  /** The tags to apply to the scan configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codesecurityScanConfigurationCreateRequestSchema: Schema<CodesecurityScanConfigurationCreateRequest> =
  s.object<CodesecurityScanConfigurationCreateRequest>(
    {
      name: s.string(),
      level: levelInspector2CodesecurityApiSchema,
      configuration: codeSecurityScanConfigurationSchema,
      scopeSettings: s.optional(s.lazy(() => scopeSettingsSchema)),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
