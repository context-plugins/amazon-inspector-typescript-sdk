import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceMapFilterSchema, type ResourceMapFilter } from "./resource-map-filter.js";
import { resourceStringFilterSchema, type ResourceStringFilter } from "./resource-string-filter.js";

export type ResourceFilterCriteria = {
  /** The account IDs used as resource filter criteria. */
  accountId?: ResourceStringFilter[];
  /** The resource IDs used as resource filter criteria. */
  resourceId?: ResourceStringFilter[];
  /** The resource types used as resource filter criteria. */
  resourceType?: ResourceStringFilter[];
  /** The ECR repository names used as resource filter criteria. */
  ecrRepositoryName?: ResourceStringFilter[];
  /** The Amazon Web Services Lambda function name used as resource filter criteria. */
  lambdaFunctionName?: ResourceStringFilter[];
  /** The ECR image tags used as resource filter criteria. */
  ecrImageTags?: ResourceStringFilter[];
  /** The EC2 instance tags used as resource filter criteria. */
  ec2InstanceTags?: ResourceMapFilter[];
  /** The Amazon Web Services Lambda function tags used as resource filter criteria. */
  lambdaFunctionTags?: ResourceMapFilter[];
  /** The cloud providers used as resource filter criteria. */
  cloudProvider?: ResourceStringFilter[];
  /** The cloud provider account IDs used as resource filter criteria. */
  cloudProviderAccountId?: ResourceStringFilter[];
  /** The cloud provider organization IDs used as resource filter criteria. */
  cloudProviderOrgId?: ResourceStringFilter[];
  /** The cloud provider regions used as resource filter criteria. */
  cloudProviderRegion?: ResourceStringFilter[];
  /** The cloud VM instance tags used as resource filter criteria. */
  cloudVmInstanceTags?: ResourceMapFilter[];
  /** The cloud container image tags used as resource filter criteria. */
  cloudContainerImageTags?: ResourceStringFilter[];
  /** The cloud container repository names used as resource filter criteria. */
  cloudContainerRepositoryName?: ResourceStringFilter[];
  /** The cloud container registry names used as resource filter criteria. */
  cloudContainerRegistryName?: ResourceStringFilter[];
  /** The cloud serverless function names used as resource filter criteria. */
  cloudServerlessFunctionName?: ResourceStringFilter[];
  /** The cloud serverless function runtimes used as resource filter criteria. */
  cloudServerlessFunctionRuntime?: ResourceStringFilter[];
  /** The cloud serverless function tags used as resource filter criteria. */
  cloudServerlessFunctionTags?: ResourceMapFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceFilterCriteriaSchema: Schema<ResourceFilterCriteria> = s.object<ResourceFilterCriteria>(
  {
    accountId: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    resourceId: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    resourceType: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    ecrRepositoryName: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    lambdaFunctionName: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    ecrImageTags: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    ec2InstanceTags: s.optional(s.array(s.lazy(() => resourceMapFilterSchema))),
    lambdaFunctionTags: s.optional(s.array(s.lazy(() => resourceMapFilterSchema))),
    cloudProvider: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudProviderAccountId: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudProviderOrgId: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudProviderRegion: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudVmInstanceTags: s.optional(s.array(s.lazy(() => resourceMapFilterSchema))),
    cloudContainerImageTags: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudContainerRepositoryName: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudContainerRegistryName: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudServerlessFunctionName: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudServerlessFunctionRuntime: s.optional(s.array(s.lazy(() => resourceStringFilterSchema))),
    cloudServerlessFunctionTags: s.optional(s.array(s.lazy(() => resourceMapFilterSchema))),
  },
  { additionalProperties: s.json() },
);
