import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Ec2Metadata = {
  /** The tags attached to the instance. */
  tags?: Record<string, string>;
  /** The ID of the Amazon Machine Image (AMI) used to launch the instance. */
  amiId?: string;
  /** The platform of the instance. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const ec2MetadataSchema: Schema<Ec2Metadata> = s.object<Ec2Metadata>(
  {
    tags: s.optional(s.record(s.string(), s.string())),
    amiId: s.optional(s.string()),
    platform: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
