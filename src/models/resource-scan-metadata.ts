import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { codeRepositoryMetadataSchema, type CodeRepositoryMetadata } from "./code-repository-metadata.js";
import { containerImageMetadataSchema, type ContainerImageMetadata } from "./container-image-metadata.js";
import {
  containerRegistryMetadataSchema,
  type ContainerRegistryMetadata,
} from "./container-registry-metadata.js";
import {
  containerRepositoryMetadataSchema,
  type ContainerRepositoryMetadata,
} from "./container-repository-metadata.js";
import { ec2MetadataSchema, type Ec2Metadata } from "./ec2-metadata.js";
import {
  ecrContainerImageMetadataSchema,
  type EcrContainerImageMetadata,
} from "./ecr-container-image-metadata.js";
import { ecrRepositoryMetadataSchema, type EcrRepositoryMetadata } from "./ecr-repository-metadata.js";
import { lambdaFunctionMetadataSchema, type LambdaFunctionMetadata } from "./lambda-function-metadata.js";
import { machineImageMetadataSchema, type MachineImageMetadata } from "./machine-image-metadata.js";
import {
  serverlessFunctionMetadataSchema,
  type ServerlessFunctionMetadata,
} from "./serverless-function-metadata.js";
import { vmInstanceMetadataSchema, type VmInstanceMetadata } from "./vm-instance-metadata.js";

export type ResourceScanMetadata = {
  ecrRepository?: EcrRepositoryMetadata;
  ecrImage?: EcrContainerImageMetadata;
  ec2?: Ec2Metadata;
  lambdaFunction?: LambdaFunctionMetadata;
  codeRepository?: CodeRepositoryMetadata;
  vmInstance?: VmInstanceMetadata;
  containerImage?: ContainerImageMetadata;
  containerRepository?: ContainerRepositoryMetadata;
  containerRegistry?: ContainerRegistryMetadata;
  serverlessFunction?: ServerlessFunctionMetadata;
  machineImage?: MachineImageMetadata;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceScanMetadataSchema: Schema<ResourceScanMetadata> = s.object<ResourceScanMetadata>(
  {
    ecrRepository: s.optional(s.lazy(() => ecrRepositoryMetadataSchema)),
    ecrImage: s.optional(s.lazy(() => ecrContainerImageMetadataSchema)),
    ec2: s.optional(s.lazy(() => ec2MetadataSchema)),
    lambdaFunction: s.optional(s.lazy(() => lambdaFunctionMetadataSchema)),
    codeRepository: s.optional(s.lazy(() => codeRepositoryMetadataSchema)),
    vmInstance: s.optional(s.lazy(() => vmInstanceMetadataSchema)),
    containerImage: s.optional(s.lazy(() => containerImageMetadataSchema)),
    containerRepository: s.optional(s.lazy(() => containerRepositoryMetadataSchema)),
    containerRegistry: s.optional(s.lazy(() => containerRegistryMetadataSchema)),
    serverlessFunction: s.optional(s.lazy(() => serverlessFunctionMetadataSchema)),
    machineImage: s.optional(s.lazy(() => machineImageMetadataSchema)),
  },
  { additionalProperties: s.json() },
);
