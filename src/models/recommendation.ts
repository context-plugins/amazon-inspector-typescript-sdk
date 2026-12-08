import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Recommendation = {
  /** The recommended course of action to remediate the finding. */
  text?: string;
  /** The URL address to the CVE remediation recommendations. */
  url?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const recommendationSchema: Schema<Recommendation> = s.object<Recommendation>(
  {
    text: s.optional(s.string()),
    url: s.optional(s.string()),
    _keysMap: {
      url: "Url",
    },
  },
  { additionalProperties: s.json() },
);
