import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type CisaData = {
  /** The date and time CISA added this vulnerability to their catalogue. */
  dateAdded?: Date;
  /** The date and time CISA expects a fix to have been provided vulnerability. */
  dateDue?: Date;
  /** The remediation action recommended by CISA for this vulnerability. */
  action?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const cisaDataSchema: Schema<CisaData> = s.object<CisaData>(
  {
    dateAdded: s.optional(s.dateTime()),
    dateDue: s.optional(s.dateTime()),
    action: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
