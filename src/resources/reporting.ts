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
  cancelFindingsReportResponseSchema,
  type CancelFindingsReportResponse,
} from "../models/cancel-findings-report-response.js";
import {
  createFindingsReportResponseSchema,
  type CreateFindingsReportResponse,
} from "../models/create-findings-report-response.js";
import {
  getFindingsReportStatusResponseSchema,
  type GetFindingsReportStatusResponse,
} from "../models/get-findings-report-status-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  reportingCancelRequestSchema,
  type ReportingCancelRequest,
} from "../models/reporting-cancel-request.js";
import {
  reportingCreateRequestSchema,
  type ReportingCreateRequest,
} from "../models/reporting-create-request.js";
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
import type { Servers } from "../servers.js";

export class Reporting {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Findings Report
   *
   * @remarks
   * Cancels the given findings report.
   *
   * @returns Success
   *
   * @throws {@link Reporting.CancelFindingsReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelFindingsReport(
    request: Reporting.CancelFindingsReportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CancelFindingsReportResponse, Reporting.CancelFindingsReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reporting/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => reportingCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelFindingsReportResponseSchema },
        errorFactory: Reporting.CancelFindingsReportError,
      },
      options,
    );
  }

  /**
   * Create Findings Report
   *
   * @remarks
   * Creates a finding report. By default only ACTIVE findings are returned in the report. To see
   * SUPRESSED or CLOSED findings you must specify a value for the findingStatus filter criteria.
   *
   * @returns Success
   *
   * @throws {@link Reporting.CreateFindingsReportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFindingsReport(
    request: Reporting.CreateFindingsReportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFindingsReportResponse, Reporting.CreateFindingsReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/reporting/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => reportingCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFindingsReportResponseSchema },
        errorFactory: Reporting.CreateFindingsReportError,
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
   * @throws {@link Reporting.GetFindingsReportStatus2Error} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getFindingsReportStatus2(
    request: Reporting.GetFindingsReportStatus2Request = {},
    options?: RequestOptions,
  ): ApiPromise<GetFindingsReportStatusResponse, Reporting.GetFindingsReportStatus2Error> {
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
        errorFactory: Reporting.GetFindingsReportStatus2Error,
      },
      options,
    );
  }
}

export namespace Reporting {
  export type CancelFindingsReportRequest = {
    body?: ReportingCancelRequest;
  };

  export class CancelFindingsReportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelFindingsReportError> = [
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

  export type CreateFindingsReportRequest = {
    body?: ReportingCreateRequest;
  };

  export class CreateFindingsReportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFindingsReportError> = [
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

  export type GetFindingsReportStatus2Request = {
    body?: ReportingStatusGetRequest;
  };

  export class GetFindingsReportStatus2Error extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetFindingsReportStatus2Error> = [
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
}
