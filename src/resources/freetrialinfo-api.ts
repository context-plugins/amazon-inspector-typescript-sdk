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
  batchGetFreeTrialInfoResponseSchema,
  type BatchGetFreeTrialInfoResponse,
} from "../models/batch-get-free-trial-info-response.js";
import {
  freetrialinfoBatchgetRequestSchema,
  type FreetrialinfoBatchgetRequest,
} from "../models/freetrialinfo-batchget-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class FreetrialinfoApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Free Trial Info
   *
   * @remarks
   * Gets free trial status for multiple Amazon Web Services accounts.
   *
   * @returns Success
   *
   * @throws {@link FreetrialinfoApi.BatchGetFreeTrialInfoError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetFreeTrialInfo(
    request: FreetrialinfoApi.BatchGetFreeTrialInfoRequest = {},
    options?: RequestOptions,
  ): ApiPromise<BatchGetFreeTrialInfoResponse, FreetrialinfoApi.BatchGetFreeTrialInfoError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/freetrialinfo/batchget"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => freetrialinfoBatchgetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetFreeTrialInfoResponseSchema },
        errorFactory: FreetrialinfoApi.BatchGetFreeTrialInfoError,
      },
      options,
    );
  }
}

export namespace FreetrialinfoApi {
  export type BatchGetFreeTrialInfoRequest = {
    body?: FreetrialinfoBatchgetRequest;
  };

  export class BatchGetFreeTrialInfoError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetFreeTrialInfoError> = [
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
}
