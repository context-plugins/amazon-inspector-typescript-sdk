import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { dateFilterSchema, type DateFilter } from "./date-filter.js";
import { mapFilterSchema, type MapFilter } from "./map-filter.js";
import { numberFilterSchema, type NumberFilter } from "./number-filter.js";
import { packageFilterSchema, type PackageFilter } from "./package-filter.js";
import { portRangeFilterSchema, type PortRangeFilter } from "./port-range-filter.js";
import { stringFilterSchema, type StringFilter } from "./string-filter.js";

export type FilterCriteria = {
  /** Details on the finding ARNs used to filter findings. */
  findingArn?: StringFilter[];
  /** Details of the Amazon Web Services account IDs used to filter findings. */
  awsAccountId?: StringFilter[];
  /** Details on the finding types used to filter findings. */
  findingType?: StringFilter[];
  /** Details on the severity used to filter findings. */
  severity?: StringFilter[];
  /** Details on the date and time a finding was first seen used to filter findings. */
  firstObservedAt?: DateFilter[];
  /** Details on the date and time a finding was last seen used to filter findings. */
  lastObservedAt?: DateFilter[];
  /** Details on the date and time a finding was last updated at used to filter findings. */
  updatedAt?: DateFilter[];
  /** Details on the finding status types used to filter findings. */
  findingStatus?: StringFilter[];
  /** Details on the finding title used to filter findings. */
  title?: StringFilter[];
  /** The Amazon Inspector score to filter on. */
  inspectorScore?: NumberFilter[];
  /** Details on the resource types used to filter findings. */
  resourceType?: StringFilter[];
  /** Details on the resource IDs used to filter findings. */
  resourceId?: StringFilter[];
  /** Details on the resource tags used to filter findings. */
  resourceTags?: MapFilter[];
  /** Details of the Amazon EC2 instance image IDs used to filter findings. */
  ec2InstanceImageId?: StringFilter[];
  /** Details of the Amazon EC2 instance VPC IDs used to filter findings. */
  ec2InstanceVpcId?: StringFilter[];
  /** Details of the Amazon EC2 instance subnet IDs used to filter findings. */
  ec2InstanceSubnetId?: StringFilter[];
  /** Details on the Amazon ECR image push date and time used to filter findings. */
  ecrImagePushedAt?: DateFilter[];
  /** Details of the Amazon ECR image architecture types used to filter findings. */
  ecrImageArchitecture?: StringFilter[];
  /** Details on the Amazon ECR registry used to filter findings. */
  ecrImageRegistry?: StringFilter[];
  /** Details on the name of the Amazon ECR repository used to filter findings. */
  ecrImageRepositoryName?: StringFilter[];
  /** The tags attached to the Amazon ECR container image. */
  ecrImageTags?: StringFilter[];
  /** Details of the Amazon ECR image hashes used to filter findings. */
  ecrImageHash?: StringFilter[];
  /**
   * Filter criteria indicating when an Amazon ECR image was last used in an Amazon ECS cluster task
   * or Amazon EKS cluster pod.
   */
  ecrImageLastInUseAt?: DateFilter[];
  /**
   * Filter criteria indicating when details for an Amazon ECR image include when an Amazon ECR
   * image is in use.
   */
  ecrImageInUseCount?: NumberFilter[];
  /** Details on the port ranges used to filter findings. */
  portRange?: PortRangeFilter[];
  /** Details on network protocol used to filter findings. */
  networkProtocol?: StringFilter[];
  /** Details of the component IDs used to filter findings. */
  componentId?: StringFilter[];
  /** Details of the component types used to filter findings. */
  componentType?: StringFilter[];
  /** Details on the vulnerability ID used to filter findings. */
  vulnerabilityId?: StringFilter[];
  /** Details on the vulnerability type used to filter findings. */
  vulnerabilitySource?: StringFilter[];
  /** Details on the vendor severity used to filter findings. */
  vendorSeverity?: StringFilter[];
  /** Details on the vulnerable packages used to filter findings. */
  vulnerablePackages?: PackageFilter[];
  /** Details on the related vulnerabilities used to filter findings. */
  relatedVulnerabilities?: StringFilter[];
  /**
   * Details on whether a fix is available through a version update. This value can be YES, NO, or
   * PARTIAL. A PARTIAL fix means that some, but not all, of the packages identified in the finding
   * have fixes available through updated versions.
   */
  fixAvailable?: StringFilter[];
  /** Filters the list of Amazon Web Services Lambda functions by the name of the function. */
  lambdaFunctionName?: StringFilter[];
  /**
   * Filters the list of Amazon Web Services Lambda functions by the function's layers. A Lambda
   * function can have up to five layers.
   */
  lambdaFunctionLayers?: StringFilter[];
  /**
   * Filters the list of Amazon Web Services Lambda functions by the runtime environment for the
   * Lambda function.
   */
  lambdaFunctionRuntime?: StringFilter[];
  /**
   * Filters the list of Amazon Web Services Lambda functions by the date and time that a user last
   * updated the configuration, in ISO 8601 format
   */
  lambdaFunctionLastModifiedAt?: DateFilter[];
  /** Filters the list of Amazon Web Services Lambda functions by execution role. */
  lambdaFunctionExecutionRoleArn?: StringFilter[];
  /** Filters the list of Amazon Web Services Lambda findings by the availability of exploits. */
  exploitAvailable?: StringFilter[];
  /**
   * The name of the detector used to identify a code vulnerability in a Lambda function used to
   * filter findings.
   */
  codeVulnerabilityDetectorName?: StringFilter[];
  /**
   * The detector type tag associated with the vulnerability used to filter findings. Detector tags
   * group related vulnerabilities by common themes or tactics. For a list of available tags by
   * programming language, see Java tags, or Python tags.
   */
  codeVulnerabilityDetectorTags?: StringFilter[];
  /**
   * The file path to the file in a Lambda function that contains a code vulnerability used to
   * filter findings.
   */
  codeVulnerabilityFilePath?: StringFilter[];
  /** The EPSS score used to filter findings. */
  epssScore?: NumberFilter[];
  /** Filter criteria for findings based on the project name in a code repository. */
  codeRepositoryProjectName?: StringFilter[];
  /**
   * Filter criteria for findings based on the repository provider type (such as GitHub, GitLab,
   * etc.).
   */
  codeRepositoryProviderType?: StringFilter[];
  /** The ID of the Amazon Machine Image (AMI) used to filter findings. */
  machineImageId?: StringFilter[];
  /** The name of the Amazon Machine Image (AMI) used to filter findings. */
  machineImageName?: StringFilter[];
  /**
   * The ID of the Amazon Web Services account that owns the Amazon Machine Image (AMI) used to
   * filter findings.
   */
  machineImageOwnerAccountId?: StringFilter[];
  /** The platform of the Amazon Machine Image (AMI) used to filter findings. */
  machineImagePlatform?: StringFilter[];
  /** Filter criteria for the cloud provider. */
  cloudProvider?: StringFilter[];
  /** Filter criteria for the cloud provider region. */
  cloudProviderRegion?: StringFilter[];
  /** Filter criteria for the cloud provider account ID. */
  cloudProviderAccountId?: StringFilter[];
  /** Filter criteria for the cloud provider organization ID. */
  cloudProviderOrgId?: StringFilter[];
  /** Filter criteria for the image reference of a VM instance. */
  cloudVmImageReference?: StringFilter[];
  /** Filter criteria for the network ID of a VM instance. */
  cloudVmNetworkId?: StringFilter[];
  /** Filter criteria for the subnet IDs of a VM instance. */
  cloudVmSubnetIds?: StringFilter[];
  /** Filter criteria for the repository name of a container image. */
  cloudImageRepositoryName?: StringFilter[];
  /** Filter criteria for the registry of a container image. */
  cloudImageRegistry?: StringFilter[];
  /** Filter criteria for the digest of a container image. */
  cloudImageDigest?: StringFilter[];
  /** Filter criteria for the tags of a container image. */
  cloudImageTags?: StringFilter[];
  /** Filter criteria for when a container image was pushed. */
  cloudImagePushedAt?: DateFilter[];
  /** Filter criteria for the architecture of a container image. */
  cloudImageArchitecture?: StringFilter[];
  /** Filter criteria for the last time a container image was in use. */
  cloudImageLastInUseAt?: DateFilter[];
  /** Filter criteria for the in-use count of a container image. */
  cloudImageInUseCount?: NumberFilter[];
  /** Filter criteria for the name of a serverless function. */
  cloudServerlessFunctionName?: StringFilter[];
  /** Filter criteria for the runtime of a serverless function. */
  cloudServerlessFunctionRuntime?: StringFilter[];
  /** Filter criteria for when a serverless function was last modified. */
  cloudServerlessFunctionLastModifiedAt?: DateFilter[];
  /** Filter criteria for the execution role of a serverless function. */
  cloudServerlessFunctionExecutionRole?: StringFilter[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const filterCriteriaSchema: Schema<FilterCriteria> = s.object<FilterCriteria>(
  {
    findingArn: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    awsAccountId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    findingType: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    severity: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    firstObservedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    lastObservedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    updatedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    findingStatus: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    title: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    inspectorScore: s.optional(s.array(s.lazy(() => numberFilterSchema))),
    resourceType: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    resourceId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    resourceTags: s.optional(s.array(s.lazy(() => mapFilterSchema))),
    ec2InstanceImageId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ec2InstanceVpcId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ec2InstanceSubnetId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImagePushedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    ecrImageArchitecture: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImageRegistry: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImageRepositoryName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImageTags: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImageHash: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    ecrImageLastInUseAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    ecrImageInUseCount: s.optional(s.array(s.lazy(() => numberFilterSchema))),
    portRange: s.optional(s.array(s.lazy(() => portRangeFilterSchema))),
    networkProtocol: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    componentId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    componentType: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    vulnerabilityId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    vulnerabilitySource: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    vendorSeverity: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    vulnerablePackages: s.optional(s.array(s.lazy(() => packageFilterSchema))),
    relatedVulnerabilities: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    fixAvailable: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    lambdaFunctionName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    lambdaFunctionLayers: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    lambdaFunctionRuntime: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    lambdaFunctionLastModifiedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    lambdaFunctionExecutionRoleArn: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    exploitAvailable: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    codeVulnerabilityDetectorName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    codeVulnerabilityDetectorTags: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    codeVulnerabilityFilePath: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    epssScore: s.optional(s.array(s.lazy(() => numberFilterSchema))),
    codeRepositoryProjectName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    codeRepositoryProviderType: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    machineImageId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    machineImageName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    machineImageOwnerAccountId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    machineImagePlatform: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProvider: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProviderRegion: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProviderAccountId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudProviderOrgId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudVmImageReference: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudVmNetworkId: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudVmSubnetIds: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImageRepositoryName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImageRegistry: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImageDigest: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImageTags: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImagePushedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    cloudImageArchitecture: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudImageLastInUseAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    cloudImageInUseCount: s.optional(s.array(s.lazy(() => numberFilterSchema))),
    cloudServerlessFunctionName: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudServerlessFunctionRuntime: s.optional(s.array(s.lazy(() => stringFilterSchema))),
    cloudServerlessFunctionLastModifiedAt: s.optional(s.array(s.lazy(() => dateFilterSchema))),
    cloudServerlessFunctionExecutionRole: s.optional(s.array(s.lazy(() => stringFilterSchema))),
  },
  { additionalProperties: s.json() },
);
