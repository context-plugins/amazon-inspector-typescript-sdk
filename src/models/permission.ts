import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Permission = {
  /** The services that the permissions allow an account to perform the given operations for. */
  service: string;
  /** The operations that can be performed with the given permissions. */
  operation: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const permissionSchema: Schema<Permission> = s.object<Permission>(
  {
    service: s.string(),
    operation: s.string(),
  },
  { additionalProperties: s.json() },
);
