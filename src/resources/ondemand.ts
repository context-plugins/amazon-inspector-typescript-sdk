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
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getOnDemandScanStatusResponseSchema,
  type GetOnDemandScanStatusResponse,
} from "../models/get-on-demand-scan-status-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listOnDemandScansResponseSchema,
  type ListOnDemandScansResponse,
} from "../models/list-on-demand-scans-response.js";
import { ondemandScanRequestSchema, type OndemandScanRequest } from "../models/ondemand-scan-request.js";
import {
  ondemandScanStatusRequestSchema,
  type OndemandScanStatusRequest,
} from "../models/ondemand-scan-status-request.js";
import { ondemandScansRequestSchema, type OndemandScansRequest } from "../models/ondemand-scans-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  startOnDemandScanResponseSchema,
  type StartOnDemandScanResponse,
} from "../models/start-on-demand-scan-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Ondemand {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get On Demand Scan Status
   *
   * @remarks
   * Retrieves the status of a specific on-demand scan for a resource.
   *
   * @returns Success
   *
   * @throws {@link Ondemand.GetOnDemandScanStatusError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getOnDemandScanStatus(
    request: Ondemand.GetOnDemandScanStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetOnDemandScanStatusResponse, Ondemand.GetOnDemandScanStatusError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ondemand/scan/status"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ondemandScanStatusRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getOnDemandScanStatusResponseSchema },
        errorFactory: Ondemand.GetOnDemandScanStatusError,
      },
      options,
    );
  }

  /**
   * List On Demand Scans
   *
   * @remarks
   * Lists the on-demand scans for a resource.
   *
   * @returns Success
   *
   * @throws {@link Ondemand.ListOnDemandScansError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listOnDemandScans(
    request: Ondemand.ListOnDemandScansRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListOnDemandScansResponse, Ondemand.ListOnDemandScansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ondemand/scans"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ondemandScansRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listOnDemandScansResponseSchema },
        errorFactory: Ondemand.ListOnDemandScansError,
      },
      options,
    );
  }

  /**
   * Start On Demand Scan
   *
   * @remarks
   * Starts an on-demand scan of the specified resource, such as an Amazon Machine Image (AMI).
   *
   * @returns Success
   *
   * @throws {@link Ondemand.StartOnDemandScanError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startOnDemandScan(
    request: Ondemand.StartOnDemandScanRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartOnDemandScanResponse, Ondemand.StartOnDemandScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ondemand/scan"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ondemandScanRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startOnDemandScanResponseSchema },
        errorFactory: Ondemand.StartOnDemandScanError,
      },
      options,
    );
  }
}

export namespace Ondemand {
  export type GetOnDemandScanStatusRequest = {
    body?: OndemandScanStatusRequest;
  };

  export class GetOnDemandScanStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetOnDemandScanStatusError> = [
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

  export type ListOnDemandScansRequest = {
    body?: OndemandScansRequest;
  };

  export class ListOnDemandScansError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListOnDemandScansError> = [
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

  export type StartOnDemandScanRequest = {
    body?: OndemandScanRequest;
  };

  export class StartOnDemandScanError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartOnDemandScanError> = [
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
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }
}
