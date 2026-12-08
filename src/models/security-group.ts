import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type SecurityGroup = {
  /** The name of the security group. */
  groupName?: string;
  /** The ID of the security group. */
  groupId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const securityGroupSchema: Schema<SecurityGroup> = s.object<SecurityGroup>(
  {
    groupName: s.optional(s.string()),
    groupId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
