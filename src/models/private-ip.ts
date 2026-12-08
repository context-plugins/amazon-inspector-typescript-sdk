import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type PrivateIp = {
  /** The DNS name of the private IP address. */
  privateDnsName?: string;
  /** The full IP address of the network inteface. */
  privateIpAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const privateIpSchema: Schema<PrivateIp> = s.object<PrivateIp>(
  {
    privateDnsName: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
