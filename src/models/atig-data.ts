import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AtigData = {
  /** The date and time this vulnerability was first observed. */
  firstSeen?: Date;
  /** The date and time this vulnerability was last observed. */
  lastSeen?: Date;
  /** The commercial sectors this vulnerability targets. */
  targets?: string[];
  /**
   * The MITRE ATT&amp;CK tactics, techniques, and procedures (TTPs) associated with vulnerability.
   */
  ttps?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const atigDataSchema: Schema<AtigData> = s.object<AtigData>(
  {
    firstSeen: s.optional(s.dateTime()),
    lastSeen: s.optional(s.dateTime()),
    targets: s.optional(s.array(s.string())),
    ttps: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
