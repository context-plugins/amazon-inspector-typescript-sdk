import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Vm = {
  /** The type of the VM instance. */
  type?: string;
  /** The name of the VM instance. */
  vmName?: string;
  /** The image reference of the VM instance. */
  vmImageReference?: string;
  /** The IPv4 addresses of the VM instance. */
  ipV4Addresses?: string[];
  /** The IPv6 addresses of the VM instance. */
  ipV6Addresses?: string[];
  /** The network ID associated with the VM instance. */
  networkId?: string;
  /** The subnet IDs of the VM instance. */
  subnetIds?: string[];
  /** The security group IDs associated with the VM instance. */
  securityGroupIds?: string[];
  /** The date and time the VM instance was launched. */
  launchedAt?: Date;
  /** The platform of the VM instance. */
  platform?: string;
  /** The execution role of the VM instance. */
  executionRole?: string;
  /** The key name associated with the VM instance. */
  keyName?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const vmSchema: Schema<Vm> = s.object<Vm>(
  {
    type: s.optional(s.string()),
    vmName: s.optional(s.string()),
    vmImageReference: s.optional(s.string()),
    ipV4Addresses: s.optional(s.array(s.string())),
    ipV6Addresses: s.optional(s.array(s.string())),
    networkId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    launchedAt: s.optional(s.dateTime()),
    platform: s.optional(s.string()),
    executionRole: s.optional(s.string()),
    keyName: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
