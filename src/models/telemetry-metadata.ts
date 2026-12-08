import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type TelemetryMetadata = {
  /** A specific type of behavioral data that is collected by the agent. */
  messageType: string;
  /** The count of messages that the agent sends to the Amazon Inspector service. */
  count: number;
  /** The data size of messages that the agent sends to the Amazon Inspector service. */
  dataSize?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const telemetryMetadataSchema: Schema<TelemetryMetadata> = s.object<TelemetryMetadata>(
  {
    messageType: s.string(),
    count: s.int(),
    dataSize: s.optional(s.int()),
  },
  { additionalProperties: s.json() },
);
