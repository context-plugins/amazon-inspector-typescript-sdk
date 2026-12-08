import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type EcrRescanDurationState = {
  /** The rescan duration configured for image push date. */
  rescanDuration?: string;
  /** The status of changes to the ECR automated re-scan duration. */
  status?: string;
  /** A timestamp representing when the last time the ECR scan duration setting was changed. */
  updatedAt?: Date;
  /** The rescan duration configured for image pull date. */
  pullDateRescanDuration?: string;
  /** The pull date for the re-scan mode. */
  pullDateRescanMode?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ecrRescanDurationStateSchema: Schema<EcrRescanDurationState> = s.object<EcrRescanDurationState>(
  {
    rescanDuration: s.optional(s.string()),
    status: s.optional(s.string()),
    updatedAt: s.optional(s.dateTime()),
    pullDateRescanDuration: s.optional(s.string()),
    pullDateRescanMode: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
