import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lambdaVpcConfigSchema, type LambdaVpcConfig } from "./lambda-vpc-config.js";

export type AwsLambdaFunctionDetails = {
  /** The name of the Amazon Web Services Lambda function. */
  functionName: string;
  /** The runtime environment for the Amazon Web Services Lambda function. */
  runtime: string;
  /** The SHA256 hash of the Amazon Web Services Lambda function's deployment package. */
  codeSha256: string;
  /** The version of the Amazon Web Services Lambda function. */
  version: string;
  /** The Amazon Web Services Lambda function's execution role. */
  executionRoleArn: string;
  /**
   * The Amazon Web Services Lambda function's layers. A Lambda function can have up to five layers.
   */
  layers?: string[];
  vpcConfig?: LambdaVpcConfig;
  /**
   * The type of deployment package. Set to Image for container image and set Zip for .zip file
   * archive.
   */
  packageType?: string;
  /**
   * The instruction set architecture that the Amazon Web Services Lambda function supports.
   * Architecture is a string array with one of the valid values. The default architecture value is
   * x86_64.
   */
  architectures?: string[];
  /** The date and time that a user last updated the configuration, in ISO 8601 format */
  lastModifiedAt?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const awsLambdaFunctionDetailsSchema: Schema<AwsLambdaFunctionDetails> =
  s.object<AwsLambdaFunctionDetails>(
    {
      functionName: s.string(),
      runtime: s.string(),
      codeSha256: s.string(),
      version: s.string(),
      executionRoleArn: s.string(),
      layers: s.optional(s.array(s.string())),
      vpcConfig: s.optional(s.lazy(() => lambdaVpcConfigSchema)),
      packageType: s.optional(s.string()),
      architectures: s.optional(s.array(s.string())),
      lastModifiedAt: s.optional(s.string()),
    },
    { additionalProperties: s.json() },
  );
