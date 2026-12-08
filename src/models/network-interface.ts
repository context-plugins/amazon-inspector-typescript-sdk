import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { privateIpSchema, type PrivateIp } from "./private-ip.js";
import { securityGroupSchema, type SecurityGroup } from "./security-group.js";

export type NetworkInterface = {
  /** The ID of the network interface. */
  networkInterfaceId?: string;
  /** The ID of a subnet associated with the network interface. */
  subnetId?: string;
  /** The ID of a VPC associated with the network interface. */
  vpcId?: string;
  /** The name of a private DNS associated with the network interface. */
  privateDnsName?: string;
  /** The private IP address associated with the network interface. */
  privateIpAddress?: string;
  /**
   * A list of the private IP addresses associated with the network interface. Includes the
   * privateDnsName and privateIpAddress.
   */
  privateIpAddresses?: PrivateIp[];
  /** The name of a public DNS associated with the network interface. */
  publicDnsName?: string;
  /** The public IP address from which the network interface is reachable. */
  publicIp?: string;
  /** The IP addresses associated with the network interface. */
  ipv6Addresses?: string[];
  /**
   * A list of the security groups associated with the network interface. Includes the groupId and
   * groupName.
   */
  securityGroups?: SecurityGroup[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const networkInterfaceSchema: Schema<NetworkInterface> = s.object<NetworkInterface>(
  {
    networkInterfaceId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    privateDnsName: s.optional(s.string()),
    privateIpAddress: s.optional(s.string()),
    privateIpAddresses: s.optional(s.array(s.lazy(() => privateIpSchema))),
    publicDnsName: s.optional(s.string()),
    publicIp: s.optional(s.string()),
    ipv6Addresses: s.optional(s.array(s.string())),
    securityGroups: s.optional(s.array(s.lazy(() => securityGroupSchema))),
  },
  { additionalProperties: s.json() },
);
