import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import { coverageListRequestSchema, type CoverageListRequest } from "../models/coverage-list-request.js";
import {
  coverageStatisticsListRequestSchema,
  type CoverageStatisticsListRequest,
} from "../models/coverage-statistics-list-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listCoverageResponseSchema, type ListCoverageResponse } from "../models/list-coverage-response.js";
import {
  listCoverageStatisticsResponseSchema,
  type ListCoverageStatisticsResponse,
} from "../models/list-coverage-statistics-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Coverage {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * List Coverage
   *
   * @remarks
   * Lists coverage details for your environment.
   *
   * @returns Success
   *
   * @throws {@link Coverage.ListCoverageError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoverage(
    request: Coverage.ListCoverageRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCoverageResponse, Coverage.ListCoverageError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/coverage/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coverageListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCoverageResponseSchema },
        errorFactory: Coverage.ListCoverageError,
      },
      options,
    );
  }

  /**
   * List Coverage Statistics
   *
   * @remarks
   * Lists Amazon Inspector coverage statistics for your environment.
   *
   * @returns Success
   *
   * @throws {@link Coverage.ListCoverageStatisticsError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCoverageStatistics(
    request: Coverage.ListCoverageStatisticsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCoverageStatisticsResponse, Coverage.ListCoverageStatisticsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/coverage/statistics/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => coverageStatisticsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCoverageStatisticsResponseSchema },
        errorFactory: Coverage.ListCoverageStatisticsError,
      },
      options,
    );
  }
}

export namespace Coverage {
  export type ListCoverageRequest = {
    body?: CoverageListRequest;
  };

  export class ListCoverageError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoverageError> = [
      {
        on: 500,
        kind: "internalServerException",
        decode: { kind: "json", schema: internalServerExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type ListCoverageStatisticsRequest = {
    body?: CoverageStatisticsListRequest;
  };

  export class ListCoverageStatisticsError extends ApiError {
    declare readonly payload:
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCoverageStatisticsError> = [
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
