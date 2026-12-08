import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountAggregationSchema, type AccountAggregation } from "./account-aggregation.js";
import { amiAggregationSchema, type AmiAggregation } from "./ami-aggregation.js";
import {
  awsEcrContainerAggregationSchema,
  type AwsEcrContainerAggregation,
} from "./aws-ecr-container-aggregation.js";
import {
  codeRepositoryAggregationSchema,
  type CodeRepositoryAggregation,
} from "./code-repository-aggregation.js";
import {
  containerImageAggregationSchema,
  type ContainerImageAggregation,
} from "./container-image-aggregation.js";
import { ec2InstanceAggregationSchema, type Ec2InstanceAggregation } from "./ec2-instance-aggregation.js";
import { findingTypeAggregationSchema, type FindingTypeAggregation } from "./finding-type-aggregation.js";
import { imageLayerAggregationSchema, type ImageLayerAggregation } from "./image-layer-aggregation.js";
import {
  lambdaFunctionAggregationSchema,
  type LambdaFunctionAggregation,
} from "./lambda-function-aggregation.js";
import { lambdaLayerAggregationSchema, type LambdaLayerAggregation } from "./lambda-layer-aggregation.js";
import { packageAggregationSchema, type PackageAggregation } from "./package-aggregation.js";
import { repositoryAggregationSchema, type RepositoryAggregation } from "./repository-aggregation.js";
import {
  serverlessFunctionAggregationSchema,
  type ServerlessFunctionAggregation,
} from "./serverless-function-aggregation.js";
import { titleAggregationSchema, type TitleAggregation } from "./title-aggregation.js";
import { vmInstanceAggregationSchema, type VmInstanceAggregation } from "./vm-instance-aggregation.js";

/** Exactly one member is set. */
export type AggregationRequest = {
  accountAggregation?: AccountAggregation;
  amiAggregation?: AmiAggregation;
  awsEcrContainerAggregation?: AwsEcrContainerAggregation;
  ec2InstanceAggregation?: Ec2InstanceAggregation;
  findingTypeAggregation?: FindingTypeAggregation;
  imageLayerAggregation?: ImageLayerAggregation;
  packageAggregation?: PackageAggregation;
  repositoryAggregation?: RepositoryAggregation;
  titleAggregation?: TitleAggregation;
  lambdaLayerAggregation?: LambdaLayerAggregation;
  lambdaFunctionAggregation?: LambdaFunctionAggregation;
  codeRepositoryAggregation?: CodeRepositoryAggregation;
  vmInstanceAggregation?: VmInstanceAggregation;
  containerImageAggregation?: ContainerImageAggregation;
  serverlessFunctionAggregation?: ServerlessFunctionAggregation;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const aggregationRequestSchema: Schema<AggregationRequest> = s.object<AggregationRequest>(
  {
    accountAggregation: s.optional(s.lazy(() => accountAggregationSchema)),
    amiAggregation: s.optional(s.lazy(() => amiAggregationSchema)),
    awsEcrContainerAggregation: s.optional(s.lazy(() => awsEcrContainerAggregationSchema)),
    ec2InstanceAggregation: s.optional(s.lazy(() => ec2InstanceAggregationSchema)),
    findingTypeAggregation: s.optional(s.lazy(() => findingTypeAggregationSchema)),
    imageLayerAggregation: s.optional(s.lazy(() => imageLayerAggregationSchema)),
    packageAggregation: s.optional(s.lazy(() => packageAggregationSchema)),
    repositoryAggregation: s.optional(s.lazy(() => repositoryAggregationSchema)),
    titleAggregation: s.optional(s.lazy(() => titleAggregationSchema)),
    lambdaLayerAggregation: s.optional(s.lazy(() => lambdaLayerAggregationSchema)),
    lambdaFunctionAggregation: s.optional(s.lazy(() => lambdaFunctionAggregationSchema)),
    codeRepositoryAggregation: s.optional(s.lazy(() => codeRepositoryAggregationSchema)),
    vmInstanceAggregation: s.optional(s.lazy(() => vmInstanceAggregationSchema)),
    containerImageAggregation: s.optional(s.lazy(() => containerImageAggregationSchema)),
    serverlessFunctionAggregation: s.optional(s.lazy(() => serverlessFunctionAggregationSchema)),
  },
  { additionalProperties: s.json() },
);
