import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeSecurityResourceSchema, type CodeSecurityResource } from "./code-security-resource.js";

export type CodeSecurityScanConfigurationAssociationSummary = {
  /** Exactly one member is set. */
  resource?: CodeSecurityResource;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const codeSecurityScanConfigurationAssociationSummarySchema: Schema<CodeSecurityScanConfigurationAssociationSummary> =
  s.object<CodeSecurityScanConfigurationAssociationSummary>(
    {
      resource: s.optional(s.lazy(() => codeSecurityResourceSchema)),
    },
    { additionalProperties: s.json() },
  );
