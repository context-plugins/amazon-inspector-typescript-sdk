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

export type GetCodeSecurityScanConfigurationResponse = {
  /** The Amazon Resource Name (ARN) of the scan configuration. */
  scanConfigurationArn?: string;
  /** The name of the scan configuration. */
  name?: string;
  configuration?: CodeSecurityScanConfiguration;
  /** The security level for the scan configuration. */
  level?: LevelInspector2CodesecurityApi;
  scopeSettings?: ScopeSettings;
  /** The timestamp when the scan configuration was created. */
  createdAt?: string;
  /** The timestamp when the scan configuration was last updated. */
  lastUpdatedAt?: string;
  /** The tags associated with the scan configuration. */
  tags?: Record<string, string>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const getCodeSecurityScanConfigurationResponseSchema: Schema<GetCodeSecurityScanConfigurationResponse> =
  s.object<GetCodeSecurityScanConfigurationResponse>(
    {
      scanConfigurationArn: s.optional(s.string()),
      name: s.optional(s.string()),
      configuration: s.optional(s.lazy(() => codeSecurityScanConfigurationSchema)),
      level: s.optional(s.lazy(() => levelInspector2CodesecurityApiSchema)),
      scopeSettings: s.optional(s.lazy(() => scopeSettingsSchema)),
      createdAt: s.optional(s.string()),
      lastUpdatedAt: s.optional(s.string()),
      tags: s.optional(s.record(s.string(), s.string())),
    },
    { additionalProperties: s.json() },
  );
