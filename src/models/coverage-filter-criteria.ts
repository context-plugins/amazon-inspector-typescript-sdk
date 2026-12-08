import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { coverageDateFilterSchema, type CoverageDateFilter } from "./coverage-date-filter.js";
import { coverageMapFilterSchema, type CoverageMapFilter } from "./coverage-map-filter.js";
import { coverageNumberFilterSchema, type CoverageNumberFilter } from "./coverage-number-filter.js";
import { coverageStringFilterSchema, type CoverageStringFilter } from "./coverage-string-filter.js";

export type CoverageFilterCriteria = {
  /**
   * The scan status code to filter on. Valid values are: ValidationException,
   * InternalServerException, ResourceNotFoundException, BadRequestException, and
   * ThrottlingException.
   */
  scanStatusCode?: CoverageStringFilter[];
  /** The scan status reason to filter on. */
  scanStatusReason?: CoverageStringFilter[];
  /** An array of Amazon Web Services account IDs to return coverage statistics for. */
  accountId?: CoverageStringFilter[];
  /** An array of Amazon Web Services resource IDs to return coverage statistics for. */
  resourceId?: CoverageStringFilter[];
  /**
   * An array of Amazon Web Services resource types to return coverage statistics for. The values
   * can be AWS_EC2_INSTANCE, AWS_LAMBDA_FUNCTION, AWS_ECR_CONTAINER_IMAGE, AWS_ECR_REPOSITORY or
   * AWS_ACCOUNT.
   */
  resourceType?: CoverageStringFilter[];
  /** An array of Amazon Inspector scan types to return coverage statistics for. */
  scanType?: CoverageStringFilter[];
  /** The Amazon ECR repository name to filter on. */
  ecrRepositoryName?: CoverageStringFilter[];
  /** The Amazon ECR image tags to filter on. */
  ecrImageTags?: CoverageStringFilter[];
  /** The Amazon EC2 instance tags to filter on. */
  ec2InstanceTags?: CoverageMapFilter[];
  /**
   * Returns coverage statistics for Amazon Web Services Lambda functions filtered by function
   * names.
   */
  lambdaFunctionName?: CoverageStringFilter[];
  /** Returns coverage statistics for Amazon Web Services Lambda functions filtered by tag. */
  lambdaFunctionTags?: CoverageMapFilter[];
  /** Returns coverage statistics for Amazon Web Services Lambda functions filtered by runtime. */
  lambdaFunctionRuntime?: CoverageStringFilter[];
  /** The machine image tags to filter coverage results by. */
  machineImageTags?: CoverageMapFilter[];
  /**
   * Filters Amazon Web Services resources based on whether Amazon Inspector has checked them for
   * vulnerabilities within the specified time range.
   */
  lastScannedAt?: CoverageDateFilter[];
  /**
   * The filter to search for Amazon EC2 instance coverage by scan mode. Valid values are
   * EC2_SSM_AGENT_BASED, EC2_AGENTLESS, and EC2_INSPECTOR_AGENT_BASED.
   */
  scanMode?: CoverageStringFilter[];
  /** The date an image was last pulled at. */
  imagePulledAt?: CoverageDateFilter[];
  /** The Amazon ECR image that was last in use. */
  ecrImageLastInUseAt?: CoverageDateFilter[];
  /** The number of Amazon ECR images in use. */
  ecrImageInUseCount?: CoverageNumberFilter[];
  /** Filter criteria for code repositories based on project name. */
  codeRepositoryProjectName?: CoverageStringFilter[];
  /**
   * Filter criteria for code repositories based on provider type (such as GitHub, GitLab, etc.).
   */
  codeRepositoryProviderType?: CoverageStringFilter[];
  /** Filter criteria for code repositories based on visibility setting (public or private). */
  codeRepositoryProviderTypeVisibility?: CoverageStringFilter[];
  /** Filter criteria for code repositories based on the ID of the last scanned commit. */
  lastScannedCommitId?: CoverageStringFilter[];
  /** The cloud provider to filter coverage results by. */
  cloudProvider?: CoverageStringFilter[];
  /** The cloud provider account ID to filter coverage results by. */
  cloudProviderAccountId?: CoverageStringFilter[];
  /** The cloud provider region to filter coverage results by. */
  cloudProviderRegion?: CoverageStringFilter[];
  /** The cloud VM instance tags to filter coverage results by. */
  cloudVmInstanceTags?: CoverageMapFilter[];
  /** The cloud container image tags to filter coverage results by. */
  cloudContainerImageTags?: CoverageStringFilter[];
  /** The cloud container repository name to filter coverage results by. */
  cloudContainerRepositoryName?: CoverageStringFilter[];
  /** The cloud container registry name to filter coverage results by. */
  cloudContainerRegistryName?: CoverageStringFilter[];
  /** The cloud serverless function name to filter coverage results by. */
  cloudServerlessFunctionName?: CoverageStringFilter[];
  /** The cloud serverless function runtime to filter coverage results by. */
  cloudServerlessFunctionRuntime?: CoverageStringFilter[];
  /** The cloud serverless function tags to filter coverage results by. */
  cloudServerlessFunctionTags?: CoverageMapFilter[];
  /** The cloud provider organization ID to filter coverage results by. */
  cloudProviderOrgId?: CoverageStringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const coverageFilterCriteriaSchema: Schema<CoverageFilterCriteria> = s.object<CoverageFilterCriteria>(
  {
    scanStatusCode: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    scanStatusReason: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    accountId: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    resourceId: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    resourceType: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    scanType: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    ecrRepositoryName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    ecrImageTags: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    ec2InstanceTags: s.optional(s.array(s.lazy(() => coverageMapFilterSchema))),
    lambdaFunctionName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    lambdaFunctionTags: s.optional(s.array(s.lazy(() => coverageMapFilterSchema))),
    lambdaFunctionRuntime: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    machineImageTags: s.optional(s.array(s.lazy(() => coverageMapFilterSchema))),
    lastScannedAt: s.optional(s.array(s.lazy(() => coverageDateFilterSchema))),
    scanMode: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    imagePulledAt: s.optional(s.array(s.lazy(() => coverageDateFilterSchema))),
    ecrImageLastInUseAt: s.optional(s.array(s.lazy(() => coverageDateFilterSchema))),
    ecrImageInUseCount: s.optional(s.array(s.lazy(() => coverageNumberFilterSchema))),
    codeRepositoryProjectName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    codeRepositoryProviderType: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    codeRepositoryProviderTypeVisibility: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    lastScannedCommitId: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudProvider: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudProviderAccountId: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudProviderRegion: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudVmInstanceTags: s.optional(s.array(s.lazy(() => coverageMapFilterSchema))),
    cloudContainerImageTags: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudContainerRepositoryName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudContainerRegistryName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudServerlessFunctionName: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudServerlessFunctionRuntime: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
    cloudServerlessFunctionTags: s.optional(s.array(s.lazy(() => coverageMapFilterSchema))),
    cloudProviderOrgId: s.optional(s.array(s.lazy(() => coverageStringFilterSchema))),
  },
  { additionalProperties: s.json() },
);
