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
  configurationGetRequestSchema,
  type ConfigurationGetRequest,
} from "../models/configuration-get-request.js";
import {
  configurationUpdateRequestSchema,
  type ConfigurationUpdateRequest,
} from "../models/configuration-update-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  getConfigurationResponseSchema,
  type GetConfigurationResponse,
} from "../models/get-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Configuration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Configuration
   *
   * @remarks
   * Retrieves setting configurations for Amazon Inspector scans. If you specify an accountId, this
   * operation returns the scan configuration for that member account. You must be the delegated
   * administrator for the specified member account. If you do not specify an accountId, this
   * operation returns your own scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Configuration.GetConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getConfiguration(
    request: Configuration.GetConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetConfigurationResponse, Configuration.GetConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuration/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getConfigurationResponseSchema },
        errorFactory: Configuration.GetConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Configuration
   *
   * @remarks
   * Updates the scan configuration for your Amazon Inspector account. If you don't specify an
   * accountId, this operation updates the delegated administrator's configuration and propagates it
   * to member accounts that have not been individually configured. If you specify an accountId,
   * this operation updates that member account's configuration. Only the delegated administrator
   * can specify an accountId; member accounts cannot call this operation.
   *
   * @returns Success
   *
   * @throws {@link Configuration.UpdateConfigurationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateConfiguration(
    request: Configuration.UpdateConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Configuration.UpdateConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/configuration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => configurationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Configuration.UpdateConfigurationError,
      },
      options,
    );
  }
}

export namespace Configuration {
  export type GetConfigurationRequest = {
    body?: ConfigurationGetRequest;
  };

  export class GetConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetConfigurationError> = [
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

  export type UpdateConfigurationRequest = {
    body?: ConfigurationUpdateRequest;
  };

  export class UpdateConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateConfigurationError> = [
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
