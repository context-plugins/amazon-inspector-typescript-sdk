import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { networkInterfaceSchema, type NetworkInterface } from "./network-interface.js";
import { tagSchema, type Tag } from "./tag.js";

export type AssetAttributes = {
  /** The schema version of this data type. */
  schemaVersion: number;
  /** The ID of the agent that is installed on the EC2 instance where the finding is generated. */
  agentId?: string;
  /** The Auto Scaling group of the EC2 instance where the finding is generated. */
  autoScalingGroup?: string;
  /**
   * The ID of the Amazon Machine Image (AMI) that is installed on the EC2 instance where the
   * finding is generated.
   */
  amiId?: string;
  /** The hostname of the EC2 instance where the finding is generated. */
  hostname?: string;
  /** The list of IP v4 addresses of the EC2 instance where the finding is generated. */
  ipv4Addresses?: string[];
  /** The tags related to the EC2 instance where the finding is generated. */
  tags?: Tag[];
  /**
   * An array of the network interfaces interacting with the EC2 instance where the finding is
   * generated.
   */
  networkInterfaces?: NetworkInterface[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const assetAttributesSchema: Schema<AssetAttributes> = s.object<AssetAttributes>(
  {
    schemaVersion: s.int(),
    agentId: s.optional(s.string()),
    autoScalingGroup: s.optional(s.string()),
    amiId: s.optional(s.string()),
    hostname: s.optional(s.string()),
    ipv4Addresses: s.optional(s.array(s.string())),
    tags: s.optional(s.array(s.lazy(() => tagSchema))),
    networkInterfaces: s.optional(s.array(s.lazy(() => networkInterfaceSchema))),
  },
  { additionalProperties: s.json() },
);
