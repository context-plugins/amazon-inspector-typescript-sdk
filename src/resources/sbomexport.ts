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
  cancelSbomExportResponseSchema,
  type CancelSbomExportResponse,
} from "../models/cancel-sbom-export-response.js";
import {
  createSbomExportResponseSchema,
  type CreateSbomExportResponse,
} from "../models/create-sbom-export-response.js";
import {
  getSbomExportResponseSchema,
  type GetSbomExportResponse,
} from "../models/get-sbom-export-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  sbomexportCancelRequestSchema,
  type SbomexportCancelRequest,
} from "../models/sbomexport-cancel-request.js";
import {
  sbomexportCreateRequestSchema,
  type SbomexportCreateRequest,
} from "../models/sbomexport-create-request.js";
import { sbomexportGetRequestSchema, type SbomexportGetRequest } from "../models/sbomexport-get-request.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Sbomexport {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Cancel Sbom Export
   *
   * @remarks
   * Cancels a software bill of materials (SBOM) report.
   *
   * @returns Success
   *
   * @throws {@link Sbomexport.CancelSbomExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  cancelSbomExport(
    request: Sbomexport.CancelSbomExportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CancelSbomExportResponse, Sbomexport.CancelSbomExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sbomexport/cancel"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sbomexportCancelRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: cancelSbomExportResponseSchema },
        errorFactory: Sbomexport.CancelSbomExportError,
      },
      options,
    );
  }

  /**
   * Create Sbom Export
   *
   * @remarks
   * Creates a software bill of materials (SBOM) report.
   *
   * @returns Success
   *
   * @throws {@link Sbomexport.CreateSbomExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createSbomExport(
    request: Sbomexport.CreateSbomExportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateSbomExportResponse, Sbomexport.CreateSbomExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sbomexport/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sbomexportCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createSbomExportResponseSchema },
        errorFactory: Sbomexport.CreateSbomExportError,
      },
      options,
    );
  }

  /**
   * Get Sbom Export
   *
   * @remarks
   * Gets details of a software bill of materials (SBOM) report.
   *
   * @returns Success
   *
   * @throws {@link Sbomexport.GetSbomExportError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getSbomExport(
    request: Sbomexport.GetSbomExportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetSbomExportResponse, Sbomexport.GetSbomExportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/sbomexport/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => sbomexportGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getSbomExportResponseSchema },
        errorFactory: Sbomexport.GetSbomExportError,
      },
      options,
    );
  }
}

export namespace Sbomexport {
  export type CancelSbomExportRequest = {
    body?: SbomexportCancelRequest;
  };

  export class CancelSbomExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CancelSbomExportError> = [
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

  export type CreateSbomExportRequest = {
    body?: SbomexportCreateRequest;
  };

  export class CreateSbomExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateSbomExportError> = [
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

  export type GetSbomExportRequest = {
    body?: SbomexportGetRequest;
  };

  export class GetSbomExportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetSbomExportError> = [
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
