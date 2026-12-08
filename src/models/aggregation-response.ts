import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  accountAggregationResponseSchema,
  type AccountAggregationResponse,
} from "./account-aggregation-response.js";
import { amiAggregationResponseSchema, type AmiAggregationResponse } from "./ami-aggregation-response.js";
import {
  awsEcrContainerAggregationResponseSchema,
  type AwsEcrContainerAggregationResponse,
} from "./aws-ecr-container-aggregation-response.js";
import {
  codeRepositoryAggregationResponseSchema,
  type CodeRepositoryAggregationResponse,
} from "./code-repository-aggregation-response.js";
import {
  containerImageAggregationResponseSchema,
  type ContainerImageAggregationResponse,
} from "./container-image-aggregation-response.js";
import {
  ec2InstanceAggregationResponseSchema,
  type Ec2InstanceAggregationResponse,
} from "./ec2-instance-aggregation-response.js";
import {
  findingTypeAggregationResponseSchema,
  type FindingTypeAggregationResponse,
} from "./finding-type-aggregation-response.js";
import {
  imageLayerAggregationResponseSchema,
  type ImageLayerAggregationResponse,
} from "./image-layer-aggregation-response.js";
import {
  lambdaFunctionAggregationResponseSchema,
  type LambdaFunctionAggregationResponse,
} from "./lambda-function-aggregation-response.js";
import {
  lambdaLayerAggregationResponseSchema,
  type LambdaLayerAggregationResponse,
} from "./lambda-layer-aggregation-response.js";
import {
  packageAggregationResponseSchema,
  type PackageAggregationResponse,
} from "./package-aggregation-response.js";
import {
  repositoryAggregationResponseSchema,
  type RepositoryAggregationResponse,
} from "./repository-aggregation-response.js";
import {
  serverlessFunctionAggregationResponseSchema,
  type ServerlessFunctionAggregationResponse,
} from "./serverless-function-aggregation-response.js";
import {
  titleAggregationResponseSchema,
  type TitleAggregationResponse,
} from "./title-aggregation-response.js";
import {
  vmInstanceAggregationResponseSchema,
  type VmInstanceAggregationResponse,
} from "./vm-instance-aggregation-response.js";

/** Exactly one member is set. */
export type AggregationResponse = {
  accountAggregation?: AccountAggregationResponse;
  amiAggregation?: AmiAggregationResponse;
  awsEcrContainerAggregation?: AwsEcrContainerAggregationResponse;
  ec2InstanceAggregation?: Ec2InstanceAggregationResponse;
  findingTypeAggregation?: FindingTypeAggregationResponse;
  imageLayerAggregation?: ImageLayerAggregationResponse;
  packageAggregation?: PackageAggregationResponse;
  repositoryAggregation?: RepositoryAggregationResponse;
  titleAggregation?: TitleAggregationResponse;
  lambdaLayerAggregation?: LambdaLayerAggregationResponse;
  lambdaFunctionAggregation?: LambdaFunctionAggregationResponse;
  codeRepositoryAggregation?: CodeRepositoryAggregationResponse;
  vmInstanceAggregation?: VmInstanceAggregationResponse;
  containerImageAggregation?: ContainerImageAggregationResponse;
  serverlessFunctionAggregation?: ServerlessFunctionAggregationResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationResponseSchema: Schema<AggregationResponse> = s.object<AggregationResponse>(
  {
    accountAggregation: s.optional(s.lazy(() => accountAggregationResponseSchema)),
    amiAggregation: s.optional(s.lazy(() => amiAggregationResponseSchema)),
    awsEcrContainerAggregation: s.optional(s.lazy(() => awsEcrContainerAggregationResponseSchema)),
    ec2InstanceAggregation: s.optional(s.lazy(() => ec2InstanceAggregationResponseSchema)),
    findingTypeAggregation: s.optional(s.lazy(() => findingTypeAggregationResponseSchema)),
    imageLayerAggregation: s.optional(s.lazy(() => imageLayerAggregationResponseSchema)),
    packageAggregation: s.optional(s.lazy(() => packageAggregationResponseSchema)),
    repositoryAggregation: s.optional(s.lazy(() => repositoryAggregationResponseSchema)),
    titleAggregation: s.optional(s.lazy(() => titleAggregationResponseSchema)),
    lambdaLayerAggregation: s.optional(s.lazy(() => lambdaLayerAggregationResponseSchema)),
    lambdaFunctionAggregation: s.optional(s.lazy(() => lambdaFunctionAggregationResponseSchema)),
    codeRepositoryAggregation: s.optional(s.lazy(() => codeRepositoryAggregationResponseSchema)),
    vmInstanceAggregation: s.optional(s.lazy(() => vmInstanceAggregationResponseSchema)),
    containerImageAggregation: s.optional(s.lazy(() => containerImageAggregationResponseSchema)),
    serverlessFunctionAggregation: s.optional(s.lazy(() => serverlessFunctionAggregationResponseSchema)),
  },
  { additionalProperties: s.json() },
);
