import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Time = {
  /** The time of day in 24-hour format (00:00). */
  timeOfDay: string;
  /** The timezone. */
  timezone: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const timeSchema: Schema<Time> = s.object<Time>(
  {
    timeOfDay: s.string(),
    timezone: s.string(),
  },
  { additionalProperties: s.json() },
);
