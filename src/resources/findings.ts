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
import {
  batchGetFindingDetailsResponseSchema,
  type BatchGetFindingDetailsResponse,
} from "../models/batch-get-finding-details-response.js";
import {
  findingsAggregationListRequestSchema,
  type FindingsAggregationListRequest,
} from "../models/findings-aggregation-list-request.js";
import {
  findingsDetailsBatchGetRequestSchema,
  type FindingsDetailsBatchGetRequest,
} from "../models/findings-details-batch-get-request.js";
import { findingsListRequestSchema, type FindingsListRequest } from "../models/findings-list-request.js";
import {
  getFindingsReportStatusResponseSchema,
  type GetFindingsReportStatusResponse,
} from "../models/get-findings-report-status-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listFindingAggregationsResponseSchema,
  type ListFindingAggregationsResponse,
} from "../models/list-finding-aggregations-response.js";
import { listFindingsResponseSchema, type ListFindingsResponse } from "../models/list-findings-response.js";
import {
  reportingStatusGetRequestSchema,
  type ReportingStatusGetRequest,
} from "../models/reporting-status-get-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import {
  xAmzTargetInspector2FindingsApiSchema,
  type XAmzTargetInspector2FindingsApi,
} from "../models/xamz-target-inspector2-findings-api.js";
import {
  xAmzTargetListFindingsSchema,
  type XAmzTargetListFindings,
} from "../models/xamz-target-list-findings.js";
import type { Servers } from "../servers.js";

export class Findings {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Finding Details
   *
   * @remarks
   * Gets vulnerability details for findings.
   *
   * @returns Success
   *
   * @throws {@link Findings.BatchGetFindingDetailsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetFindingDetails(
    request: Findings.BatchGetFindingDetailsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetFindingDetailsResponse, Findings.BatchGetFindingDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/findings/details/batch/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => findingsDetailsBatchGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetFindingDetailsResponseSchema },
        errorFactory: Findings.BatchGetFindingDetailsError,
      },
      options,
    );
  }

  /**
   * Describe Findings
   *
   * @remarks
   * Describes the findings that are specified by the ARNs of the findings.
   *
   * @returns Success
   *
   * @throws {@link Findings.DescribeFindingsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeFindings(
    request: Findings.DescribeFindingsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, Findings.DescribeFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetInspector2FindingsApiSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Findings.DescribeFindingsError,
      },
      options,
    );
  }

  /**
   * Get Findings Report Status
   *
   * @remarks
   * Gets the status of a findings report.
   *
   * @returns Success
   *
   * @throws {@link Findings.GetFindingsReportStatusError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsReportStatus(
    request: Findings.GetFindingsReportStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetFindingsReportStatusResponse, Findings.GetFindingsReportStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reporting/status/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => reportingStatusGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getFindingsReportStatusResponseSchema },
        errorFactory: Findings.GetFindingsReportStatusError,
      },
      options,
    );
  }

  /**
   * List Finding Aggregations
   *
   * @remarks
   * Lists aggregated finding data for your environment based on specific criteria.
   *
   * @returns Success
   *
   * @throws {@link Findings.ListFindingAggregationsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindingAggregations(
    request: Findings.ListFindingAggregationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFindingAggregationsResponse, Findings.ListFindingAggregationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/findings/aggregation/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => findingsAggregationListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFindingAggregationsResponseSchema },
        errorFactory: Findings.ListFindingAggregationsError,
      },
      options,
    );
  }

  /**
   * List Findings
   *
   * @remarks
   * Lists findings for your environment.
   *
   * @returns Success
   *
   * @throws {@link Findings.ListFindingsError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindings(
    request: Findings.ListFindingsRequestParams = {},
    options?: RequestOptions,
  ): ApiPromise<ListFindingsResponse, Findings.ListFindingsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/findings/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => findingsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFindingsResponseSchema },
        errorFactory: Findings.ListFindingsError,
      },
      options,
    );
  }

  /**
   * List Findings
   *
   * @remarks
   * Lists findings that are generated by the assessment runs that are specified by the ARNs of the
   * assessment runs.
   *
   * @returns Success
   *
   * @throws {@link Findings.ListFindingsInspector2FindingsApiError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFindingsInspector2FindingsApi(
    request: Findings.ListFindingsInspector2FindingsApiRequest,
    options?: RequestOptions,
  ): ApiPromise<undefined, Findings.ListFindingsInspector2FindingsApiError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListFindings"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListFindingsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: Findings.ListFindingsInspector2FindingsApiError,
      },
      options,
    );
  }
}

export namespace Findings {
  export type BatchGetFindingDetailsRequest = {
    body?: FindingsDetailsBatchGetRequest;
  };

  export class BatchGetFindingDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetFindingDetailsError> = [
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

  export type DescribeFindingsRequestParams = {
    xAmzTarget: XAmzTargetInspector2FindingsApi;
  };

  export class DescribeFindingsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeFindingsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type GetFindingsReportStatusRequest = {
    body?: ReportingStatusGetRequest;
  };

  export class GetFindingsReportStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsReportStatusError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFindingAggregationsRequest = {
    body?: FindingsAggregationListRequest;
  };

  export class ListFindingAggregationsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingAggregationsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFindingsRequestParams = {
    body?: FindingsListRequest;
  };

  export class ListFindingsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingsError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListFindingsInspector2FindingsApiRequest = {
    xAmzTarget: XAmzTargetListFindings;
  };

  export class ListFindingsInspector2FindingsApiError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFindingsInspector2FindingsApiError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
