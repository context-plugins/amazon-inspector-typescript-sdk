import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  accessDeniedExceptionSchema,
  type AccessDeniedException,
} from "../models/access-denied-exception.js";
import { clusterGetRequestSchema, type ClusterGetRequest } from "../models/cluster-get-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  connectorscanconfigurationUpdateRequestSchema,
  type ConnectorscanconfigurationUpdateRequest,
} from "../models/connectorscanconfiguration-update-request.js";
import {
  connectorscanconfigurationsListRequestSchema,
  type ConnectorscanconfigurationsListRequest,
} from "../models/connectorscanconfigurations-list-request.js";
import {
  getClustersForImageResponseSchema,
  type GetClustersForImageResponse,
} from "../models/get-clusters-for-image-response.js";
import {
  inspectorScanInternalServerExceptionSchema,
  type InspectorScanInternalServerException,
} from "../models/inspector-scan-internal-server-exception.js";
import {
  inspectorScanValidationExceptionSchema,
  type InspectorScanValidationException,
} from "../models/inspector-scan-validation-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listConnectorScanConfigurationsResponseSchema,
  type ListConnectorScanConfigurationsResponse,
} from "../models/list-connector-scan-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { scanSbomRequestSchema, type ScanSbomRequest } from "../models/scan-sbom-request.js";
import { scanSbomResponseSchema, type ScanSbomResponse } from "../models/scan-sbom-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetAddAttributesToFindingsSchema,
  type XAmzTargetAddAttributesToFindings,
} from "../models/xamz-target-add-attributes-to-findings.js";
import {
  xAmzTargetCreateExclusionsPreviewSchema,
  type XAmzTargetCreateExclusionsPreview,
} from "../models/xamz-target-create-exclusions-preview.js";
import {
  xAmzTargetCreateResourceGroupSchema,
  type XAmzTargetCreateResourceGroup,
} from "../models/xamz-target-create-resource-group.js";
import {
  xAmzTargetDescribeCrossAccountAccessRoleSchema,
  type XAmzTargetDescribeCrossAccountAccessRole,
} from "../models/xamz-target-describe-cross-account-access-role.js";
import {
  xAmzTargetDescribeExclusionsSchema,
  type XAmzTargetDescribeExclusions,
} from "../models/xamz-target-describe-exclusions.js";
import {
  xAmzTargetDescribeResourceGroupsSchema,
  type XAmzTargetDescribeResourceGroups,
} from "../models/xamz-target-describe-resource-groups.js";
import {
  xAmzTargetDescribeRulesPackagesSchema,
  type XAmzTargetDescribeRulesPackages,
} from "../models/xamz-target-describe-rules-packages.js";
import {
  xAmzTargetGetAssessmentReportSchema,
  type XAmzTargetGetAssessmentReport,
} from "../models/xamz-target-get-assessment-report.js";
import {
  xAmzTargetGetExclusionsPreviewSchema,
  type XAmzTargetGetExclusionsPreview,
} from "../models/xamz-target-get-exclusions-preview.js";
import {
  xAmzTargetGetTelemetryMetadataSchema,
  type XAmzTargetGetTelemetryMetadata,
} from "../models/xamz-target-get-telemetry-metadata.js";
import {
  xAmzTargetInspector2OperationsApiSchema,
  type XAmzTargetInspector2OperationsApi,
} from "../models/xamz-target-inspector2-operations-api.js";
import {
  xAmzTargetListAssessmentRunAgentsSchema,
  type XAmzTargetListAssessmentRunAgents,
} from "../models/xamz-target-list-assessment-run-agents.js";
import {
  xAmzTargetListEventSubscriptionsSchema,
  type XAmzTargetListEventSubscriptions,
} from "../models/xamz-target-list-event-subscriptions.js";
import {
  xAmzTargetListExclusionsSchema,
  type XAmzTargetListExclusions,
} from "../models/xamz-target-list-exclusions.js";
import {
  xAmzTargetListRulesPackagesSchema,
  type XAmzTargetListRulesPackages,
} from "../models/xamz-target-list-rules-packages.js";
import {
  xAmzTargetRegisterCrossAccountAccessRoleSchema,
  type XAmzTargetRegisterCrossAccountAccessRole,
} from "../models/xamz-target-register-cross-account-access-role.js";
import {
  xAmzTargetRemoveAttributesFromFindingsSchema,
  type XAmzTargetRemoveAttributesFromFindings,
} from "../models/xamz-target-remove-attributes-from-findings.js";
import {
  xAmzTargetSubscribeToEventSchema,
  type XAmzTargetSubscribeToEvent,
} from "../models/xamz-target-subscribe-to-event.js";
import {
  xAmzTargetUnsubscribeFromEventSchema,
  type XAmzTargetUnsubscribeFromEvent,
} from "../models/xamz-target-unsubscribe-from-event.js";
import type { Servers } from "../servers.js";

export class Operations {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Add Attributes To Findings
   *
   * @remarks
   * Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the
   * findings.
   *
   * @returns Success
   *
   * @throws {@link Operations.AddAttributesToFindingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  addAttributesToFindings(
    request: Operations.AddAttributesToFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.AddAttributesToFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#AddAttributesToFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetAddAttributesToFindingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.AddAttributesToFindingsError,
      },
      options,
    );
  }

  /**
   * Create Exclusions Preview
   *
   * @remarks
   * Starts the generation of an exclusions preview for the specified assessment template. The
   * exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect
   * before it runs the assessment.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateExclusionsPreviewError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createExclusionsPreview(
    request: Operations.CreateExclusionsPreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateExclusionsPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#CreateExclusionsPreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetCreateExclusionsPreviewSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateExclusionsPreviewError,
      },
      options,
    );
  }

  /**
   * Create Resource Group
   *
   * @remarks
   * Creates a resource group using the specified set of tags (key and value pairs) that are used to
   * select the EC2 instances to be included in an Amazon Inspector assessment target. The created
   * resource group is then used to create an Amazon Inspector assessment target. For more
   * information, see CreateAssessmentTarget.
   *
   * @returns Success
   *
   * @throws {@link Operations.CreateResourceGroupError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createResourceGroup(
    request: Operations.CreateResourceGroupRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.CreateResourceGroupError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#CreateResourceGroup"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetCreateResourceGroupSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.CreateResourceGroupError,
      },
      options,
    );
  }

  /**
   * Describe Cross Account Access Role
   *
   * @remarks
   * Describes the IAM role that enables Amazon Inspector to access your AWS account.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeCrossAccountAccessRoleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeCrossAccountAccessRole(
    request: Operations.DescribeCrossAccountAccessRoleRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeCrossAccountAccessRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeCrossAccountAccessRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeCrossAccountAccessRoleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeCrossAccountAccessRoleError,
      },
      options,
    );
  }

  /**
   * Describe Exclusions
   *
   * @remarks
   * Describes the exclusions that are specified by the exclusions' ARNs.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeExclusionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeExclusions(
    request: Operations.DescribeExclusionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeExclusionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeExclusions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeExclusionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeExclusionsError,
      },
      options,
    );
  }

  /**
   * Describe Resource Groups
   *
   * @remarks
   * Describes the resource groups that are specified by the ARNs of the resource groups.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeResourceGroupsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeResourceGroups(
    request: Operations.DescribeResourceGroupsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeResourceGroupsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeResourceGroups"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeResourceGroupsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeResourceGroupsError,
      },
      options,
    );
  }

  /**
   * Describe Rules Packages
   *
   * @remarks
   * Describes the rules packages that are specified by the ARNs of the rules packages.
   *
   * @returns Success
   *
   * @throws {@link Operations.DescribeRulesPackagesError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeRulesPackages(
    request: Operations.DescribeRulesPackagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.DescribeRulesPackagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeRulesPackages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeRulesPackagesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.DescribeRulesPackagesError,
      },
      options,
    );
  }

  /**
   * Get Assessment Report
   *
   * @remarks
   * Produces an assessment report that includes detailed and comprehensive results of a specified
   * assessment run.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetAssessmentReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getAssessmentReport(
    request: Operations.GetAssessmentReportRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetAssessmentReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#GetAssessmentReport"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetAssessmentReportSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetAssessmentReportError,
      },
      options,
    );
  }

  /**
   * Get Clusters For Image
   *
   * @remarks
   * Returns a list of clusters and metadata associated with an image.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetClustersForImageError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getClustersForImage(
    request: Operations.GetClustersForImageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetClustersForImageResponse, Operations.GetClustersForImageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cluster/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => clusterGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getClustersForImageResponseSchema },
        errorFactory: Operations.GetClustersForImageError,
      },
      options,
    );
  }

  /**
   * Get Exclusions Preview
   *
   * @remarks
   * Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview
   * token. You can obtain the preview token by running the CreateExclusionsPreview API.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetExclusionsPreviewError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getExclusionsPreview(
    request: Operations.GetExclusionsPreviewRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetExclusionsPreviewError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#GetExclusionsPreview"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetExclusionsPreviewSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetExclusionsPreviewError,
      },
      options,
    );
  }

  /**
   * Get Telemetry Metadata
   *
   * @remarks
   * Information about the data that is collected for the specified assessment run.
   *
   * @returns Success
   *
   * @throws {@link Operations.GetTelemetryMetadataError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getTelemetryMetadata(
    request: Operations.GetTelemetryMetadataRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.GetTelemetryMetadataError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#GetTelemetryMetadata"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetGetTelemetryMetadataSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.GetTelemetryMetadataError,
      },
      options,
    );
  }

  /**
   * List Assessment Run Agents
   *
   * @remarks
   * Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListAssessmentRunAgentsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentRunAgents(
    request: Operations.ListAssessmentRunAgentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListAssessmentRunAgentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListAssessmentRunAgents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAssessmentRunAgentsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListAssessmentRunAgentsError,
      },
      options,
    );
  }

  /**
   * List Connector Scan Configurations
   *
   * @remarks
   * Lists scan configurations for Amazon Web Services Config connectors. Results are paginated. Use
   * the nextToken parameter to retrieve the next page of results.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListConnectorScanConfigurationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listConnectorScanConfigurations(
    request: Operations.ListConnectorScanConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListConnectorScanConfigurationsResponse, Operations.ListConnectorScanConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connectorscanconfigurations/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectorscanconfigurationsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listConnectorScanConfigurationsResponseSchema },
        errorFactory: Operations.ListConnectorScanConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Event Subscriptions
   *
   * @remarks
   * Lists all the event subscriptions for the assessment template that is specified by the ARN of
   * the assessment template. For more information, see SubscribeToEvent and UnsubscribeFromEvent.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListEventSubscriptionsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listEventSubscriptions(
    request: Operations.ListEventSubscriptionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListEventSubscriptionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListEventSubscriptions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListEventSubscriptionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListEventSubscriptionsError,
      },
      options,
    );
  }

  /**
   * List Exclusions
   *
   * @remarks
   * List exclusions that are generated by the assessment run.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListExclusionsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listExclusions(
    request: Operations.ListExclusionsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListExclusionsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListExclusions"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListExclusionsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListExclusionsError,
      },
      options,
    );
  }

  /**
   * List Rules Packages
   *
   * @remarks
   * Lists all available Amazon Inspector rules packages.
   *
   * @returns Success
   *
   * @throws {@link Operations.ListRulesPackagesError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listRulesPackages(
    request: Operations.ListRulesPackagesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.ListRulesPackagesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListRulesPackages"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListRulesPackagesSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.ListRulesPackagesError,
      },
      options,
    );
  }

  /**
   * Preview Agents
   *
   * @remarks
   * Previews the agents installed on the EC2 instances that are part of the specified assessment
   * target.
   *
   * @returns Success
   *
   * @throws {@link Operations.PreviewAgentsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  previewAgents(
    request: Operations.PreviewAgentsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.PreviewAgentsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#PreviewAgents"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetInspector2OperationsApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.PreviewAgentsError,
      },
      options,
    );
  }

  /**
   * Register Cross Account Access Role
   *
   * @remarks
   * Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform
   * security assessments.
   *
   * @returns Success
   *
   * @throws {@link Operations.RegisterCrossAccountAccessRoleError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  registerCrossAccountAccessRole(
    request: Operations.RegisterCrossAccountAccessRoleRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RegisterCrossAccountAccessRoleError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#RegisterCrossAccountAccessRole"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRegisterCrossAccountAccessRoleSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RegisterCrossAccountAccessRoleError,
      },
      options,
    );
  }

  /**
   * Remove Attributes From Findings
   *
   * @remarks
   * Removes entire attributes (key and value pairs) from the findings that are specified by the
   * ARNs of the findings where an attribute with the specified key exists.
   *
   * @returns Success
   *
   * @throws {@link Operations.RemoveAttributesFromFindingsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  removeAttributesFromFindings(
    request: Operations.RemoveAttributesFromFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.RemoveAttributesFromFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#RemoveAttributesFromFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetRemoveAttributesFromFindingsSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.RemoveAttributesFromFindingsError,
      },
      options,
    );
  }

  /**
   * Scan Sbom
   *
   * @remarks
   * Scans a provided CycloneDX 1.5 SBOM and reports on any vulnerabilities discovered in that SBOM.
   * You can generate compatible SBOMs for your resources using the Amazon Inspector SBOM generator.
   * The output of this action reports NVD and CVSS scores when NVD and CVSS scores are available.
   * Because the output reports both scores, you might notice a discrepency between them. However,
   * you can triage the severity of either score depending on the vendor of your choosing.
   *
   * @returns Success
   *
   * @throws {@link Operations.ScanSbomError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  scanSbom(
    request: Operations.ScanSbomRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ScanSbomResponse, Operations.ScanSbomError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.tertiary("/scan/sbom"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "json", value: request.body, schema: s.optional(s.lazy(() => scanSbomRequestSchema)) },
      },
      {
        success: { kind: "json", schema: scanSbomResponseSchema },
        errorFactory: Operations.ScanSbomError,
      },
      options,
    );
  }

  /**
   * Subscribe To Event
   *
   * @remarks
   * Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a
   * specified event to a specified SNS topic.
   *
   * @returns Success
   *
   * @throws {@link Operations.SubscribeToEventError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  subscribeToEvent(
    request: Operations.SubscribeToEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.SubscribeToEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#SubscribeToEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSubscribeToEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.SubscribeToEventError,
      },
      options,
    );
  }

  /**
   * Unsubscribe From Event
   *
   * @remarks
   * Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a
   * specified event to a specified SNS topic.
   *
   * @returns Success
   *
   * @throws {@link Operations.UnsubscribeFromEventError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  unsubscribeFromEvent(
    request: Operations.UnsubscribeFromEventRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Operations.UnsubscribeFromEventError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#UnsubscribeFromEvent"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetUnsubscribeFromEventSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Operations.UnsubscribeFromEventError,
      },
      options,
    );
  }

  /**
   * Update Connector Scan Configuration
   *
   * @remarks
   * Updates scan configuration settings for resources associated with an Amazon Web Services Config
   * connector.
   *
   * @returns Success
   *
   * @throws {@link Operations.UpdateConnectorScanConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConnectorScanConfiguration(
    request: Operations.UpdateConnectorScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Operations.UpdateConnectorScanConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/connectorscanconfiguration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => connectorscanconfigurationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Operations.UpdateConnectorScanConfigurationError,
      },
      options,
    );
  }
}

export namespace Operations {
  export type AddAttributesToFindingsRequestParams = {
    xAmzTarget: XAmzTargetAddAttributesToFindings;
  };

  export class AddAttributesToFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<AddAttributesToFindingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type CreateExclusionsPreviewRequestParams = {
    xAmzTarget: XAmzTargetCreateExclusionsPreview;
  };

  export class CreateExclusionsPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateExclusionsPreviewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type CreateResourceGroupRequestParams = {
    xAmzTarget: XAmzTargetCreateResourceGroup;
  };

  export class CreateResourceGroupError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateResourceGroupError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type DescribeCrossAccountAccessRoleRequest = {
    xAmzTarget: XAmzTargetDescribeCrossAccountAccessRole;
  };

  export class DescribeCrossAccountAccessRoleError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeCrossAccountAccessRoleError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
    ];
  }

  export type DescribeExclusionsRequestParams = {
    xAmzTarget: XAmzTargetDescribeExclusions;
  };

  export class DescribeExclusionsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeExclusionsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeResourceGroupsRequestParams = {
    xAmzTarget: XAmzTargetDescribeResourceGroups;
  };

  export class DescribeResourceGroupsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeResourceGroupsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type DescribeRulesPackagesRequestParams = {
    xAmzTarget: XAmzTargetDescribeRulesPackages;
  };

  export class DescribeRulesPackagesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeRulesPackagesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetAssessmentReportRequestParams = {
    xAmzTarget: XAmzTargetGetAssessmentReport;
  };

  export class GetAssessmentReportError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetAssessmentReportError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type GetClustersForImageRequest = {
    body?: ClusterGetRequest;
  };

  export class GetClustersForImageError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetClustersForImageError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type GetExclusionsPreviewRequestParams = {
    xAmzTarget: XAmzTargetGetExclusionsPreview;
  };

  export class GetExclusionsPreviewError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetExclusionsPreviewError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetTelemetryMetadataRequestParams = {
    xAmzTarget: XAmzTargetGetTelemetryMetadata;
  };

  export class GetTelemetryMetadataError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetTelemetryMetadataError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAssessmentRunAgentsRequestParams = {
    xAmzTarget: XAmzTargetListAssessmentRunAgents;
  };

  export class ListAssessmentRunAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentRunAgentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListConnectorScanConfigurationsRequest = {
    body?: ConnectorscanconfigurationsListRequest;
  };

  export class ListConnectorScanConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListConnectorScanConfigurationsError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListEventSubscriptionsRequestParams = {
    xAmzTarget: XAmzTargetListEventSubscriptions;
  };

  export class ListEventSubscriptionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListEventSubscriptionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListExclusionsRequestParams = {
    xAmzTarget: XAmzTargetListExclusions;
  };

  export class ListExclusionsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListExclusionsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListRulesPackagesRequestParams = {
    xAmzTarget: XAmzTargetListRulesPackages;
  };

  export class ListRulesPackagesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListRulesPackagesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type PreviewAgentsRequestParams = {
    xAmzTarget: XAmzTargetInspector2OperationsApi;
  };

  export class PreviewAgentsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<PreviewAgentsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type RegisterCrossAccountAccessRoleRequestParams = {
    xAmzTarget: XAmzTargetRegisterCrossAccountAccessRole;
  };

  export class RegisterCrossAccountAccessRoleError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RegisterCrossAccountAccessRoleError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type RemoveAttributesFromFindingsRequestParams = {
    xAmzTarget: XAmzTargetRemoveAttributesFromFindings;
  };

  export class RemoveAttributesFromFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<RemoveAttributesFromFindingsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type ScanSbomRequestParams = {
    body?: ScanSbomRequest;
  };

  export class ScanSbomError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"inspectorScanInternalServerException", InspectorScanInternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"inspectorScanValidationException", InspectorScanValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ScanSbomError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      {
        on: 500,
        kind: "inspectorScanInternalServerException",
        decode: { kind: "json", schema: inspectorScanInternalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      {
        on: 400,
        kind: "inspectorScanValidationException",
        decode: { kind: "json", schema: inspectorScanValidationExceptionSchema },
      },
    ];
  }

  export type SubscribeToEventRequestParams = {
    xAmzTarget: XAmzTargetSubscribeToEvent;
  };

  export class SubscribeToEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<SubscribeToEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type UnsubscribeFromEventRequestParams = {
    xAmzTarget: XAmzTargetUnsubscribeFromEvent;
  };

  export class UnsubscribeFromEventError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<UnsubscribeFromEventError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type UpdateConnectorScanConfigurationRequest = {
    body?: ConnectorscanconfigurationUpdateRequest;
  };

  export class UpdateConnectorScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConnectorScanConfigurationError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 409, kind: "conflictException", decode: { kind: "json", schema: conflictExceptionSchema } },
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
