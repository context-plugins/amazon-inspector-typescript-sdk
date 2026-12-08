import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SeverityCounts = {
  /** The total count of findings from all severities. */
  all?: number;
  /** The total count of medium severity findings. */
  medium?: number;
  /** The total count of high severity findings. */
  high?: number;
  /** The total count of critical severity findings. */
  critical?: number;
  /** The total count of low severity findings. */
  low?: number;
  /** The total count of informational severity findings. */
  informational?: number;
  /** The total count of untriaged findings. */
  untriaged?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const severityCountsSchema: Schema<SeverityCounts> = s.object<SeverityCounts>(
  {
    all: s.optional(s.int()),
    medium: s.optional(s.int()),
    high: s.optional(s.int()),
    critical: s.optional(s.int()),
    low: s.optional(s.int()),
    informational: s.optional(s.int()),
    untriaged: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
