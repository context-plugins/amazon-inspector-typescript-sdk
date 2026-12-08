import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type ServerlessFunction = {
  /** The name of the serverless function. */
  serverlessFunctionName?: string;
  /** The runtime of the serverless function. */
  runtime?: string;
  /** The version of the serverless function. */
  version?: string;
  /** The code digest of the serverless function. */
  codeDigest?: string;
  /** The date and time the serverless function was last modified. */
  lastModifiedAt?: Date;
  /** The network ID associated with the serverless function. */
  networkId?: string;
  /** The subnet IDs associated with the serverless function. */
  subnetIds?: string[];
  /** The security group IDs associated with the serverless function. */
  securityGroupIds?: string[];
  /** The execution role of the serverless function. */
  executionRole?: string;
  /** The package type of the serverless function. */
  packageType?: string;
  /** The architectures of the serverless function. */
  architectures?: string[];
  /** The layers of the serverless function. */
  layers?: string[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const serverlessFunctionSchema: Schema<ServerlessFunction> = s.object<ServerlessFunction>(
  {
    serverlessFunctionName: s.optional(s.string()),
    runtime: s.optional(s.string()),
    version: s.optional(s.string()),
    codeDigest: s.optional(s.string()),
    lastModifiedAt: s.optional(s.dateTime()),
    networkId: s.optional(s.string()),
    subnetIds: s.optional(s.array(s.string())),
    securityGroupIds: s.optional(s.array(s.string())),
    executionRole: s.optional(s.string()),
    packageType: s.optional(s.string()),
    architectures: s.optional(s.array(s.string())),
    layers: s.optional(s.array(s.string())),
  },
  { additionalProperties: s.json() },
);
