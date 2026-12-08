import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type AwsEc2InstanceDetails = {
  /** The type of the Amazon EC2 instance. */
  type?: string;
  /** The image ID of the Amazon EC2 instance. */
  imageId?: string;
  /** The IPv4 addresses of the Amazon EC2 instance. */
  ipV4Addresses?: string[];
  /** The IPv6 addresses of the Amazon EC2 instance. */
  ipV6Addresses?: string[];
  /** The name of the key pair used to launch the Amazon EC2 instance. */
  keyName?: string;
  /** The IAM instance profile ARN of the Amazon EC2 instance. */
  iamInstanceProfileArn?: string;
  /** The VPC ID of the Amazon EC2 instance. */
  vpcId?: string;
  /** The subnet ID of the Amazon EC2 instance. */
  subnetId?: string;
  /** The date and time the Amazon EC2 instance was launched at. */
  launchedAt?: Date;
  /** The platform of the Amazon EC2 instance. */
  platform?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsEc2InstanceDetailsSchema: Schema<AwsEc2InstanceDetails> = s.object<AwsEc2InstanceDetails>(
  {
    type: s.optional(s.string()),
    imageId: s.optional(s.string()),
    ipV4Addresses: s.optional(s.array(s.string())),
    ipV6Addresses: s.optional(s.array(s.string())),
    keyName: s.optional(s.string()),
    iamInstanceProfileArn: s.optional(s.string()),
    vpcId: s.optional(s.string()),
    subnetId: s.optional(s.string()),
    launchedAt: s.optional(s.dateTime()),
    platform: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
