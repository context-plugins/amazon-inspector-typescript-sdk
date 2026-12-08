import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AmiTagFilter = {
  /** The tag key to match against an AMI's tags. */
  key: string;
  /**
   * The tag value to match against an AMI's tags. If omitted, the filter matches on the tag key
   * alone.
   */
  value?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const amiTagFilterSchema: Schema<AmiTagFilter> = s.object<AmiTagFilter>(
  {
    key: s.string(),
    value: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
