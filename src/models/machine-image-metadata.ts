import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type MachineImageMetadata = {
  /** The tags associated with the machine image. */
  tags?: Record<string, string>;
  /** The platform of the machine image. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const machineImageMetadataSchema: Schema<MachineImageMetadata> = s.object<MachineImageMetadata>(
  {
    tags: s.optional(s.record(s.string(), s.string())),
    platform: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
