import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { awsEc2InstanceDetailsSchema, type AwsEc2InstanceDetails } from "./aws-ec2-instance-details.js";
import {
  awsEcrContainerImageDetailsSchema,
  type AwsEcrContainerImageDetails,
} from "./aws-ecr-container-image-details.js";
import {
  awsLambdaFunctionDetailsSchema,
  type AwsLambdaFunctionDetails,
} from "./aws-lambda-function-details.js";
import { codeRepositoryDetailsSchema, type CodeRepositoryDetails } from "./code-repository-details.js";
import { imageSchema, type Image } from "./image.js";
import { machineImageDetailsSchema, type MachineImageDetails } from "./machine-image-details.js";
import { serverlessFunctionSchema, type ServerlessFunction } from "./serverless-function.js";
import { vmSchema, type Vm } from "./vm.js";

export type ResourceDetails = {
  awsEc2Instance?: AwsEc2InstanceDetails;
  awsEcrContainerImage?: AwsEcrContainerImageDetails;
  awsLambdaFunction?: AwsLambdaFunctionDetails;
  codeRepository?: CodeRepositoryDetails;
  machineImage?: MachineImageDetails;
  vm?: Vm;
  image?: Image;
  serverlessFunction?: ServerlessFunction;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceDetailsSchema: Schema<ResourceDetails> = s.object<ResourceDetails>(
  {
    awsEc2Instance: s.optional(s.lazy(() => awsEc2InstanceDetailsSchema)),
    awsEcrContainerImage: s.optional(s.lazy(() => awsEcrContainerImageDetailsSchema)),
    awsLambdaFunction: s.optional(s.lazy(() => awsLambdaFunctionDetailsSchema)),
    codeRepository: s.optional(s.lazy(() => codeRepositoryDetailsSchema)),
    machineImage: s.optional(s.lazy(() => machineImageDetailsSchema)),
    vm: s.optional(s.lazy(() => vmSchema)),
    image: s.optional(s.lazy(() => imageSchema)),
    serverlessFunction: s.optional(s.lazy(() => serverlessFunctionSchema)),
  },
  { additionalProperties: s.json() },
);
