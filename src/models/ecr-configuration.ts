import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrConfiguration = {
  /** The rescan duration configured for image push date. */
  rescanDuration: string;
  /** The rescan duration configured for image pull date. */
  pullDateRescanDuration?: string;
  /** The pull date for the re-scan mode. */
  pullDateRescanMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrConfigurationSchema: Schema<EcrConfiguration> = s.object<EcrConfiguration>(
  {
    rescanDuration: s.string(),
    pullDateRescanDuration: s.optional(s.string()),
    pullDateRescanMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
