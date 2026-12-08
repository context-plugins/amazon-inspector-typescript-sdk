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
  cissessionHealthSendRequestSchema,
  type CissessionHealthSendRequest,
} from "../models/cissession-health-send-request.js";
import {
  cissessionStartRequestSchema,
  type CissessionStartRequest,
} from "../models/cissession-start-request.js";
import {
  cissessionStopRequestSchema,
  type CissessionStopRequest,
} from "../models/cissession-stop-request.js";
import {
  cissessionTelemetrySendRequestSchema,
  type CissessionTelemetrySendRequest,
} from "../models/cissession-telemetry-send-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Cissession {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Send Cis Session Health
   *
   * @remarks
   * Sends a CIS session health. This API is used by the Amazon Inspector SSM plugin to communicate
   * with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a
   * CIS scan session for the scan ID supplied by the service.
   *
   * @returns Success
   *
   * @throws {@link Cissession.SendCisSessionHealthError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendCisSessionHealth(
    request: Cissession.SendCisSessionHealthRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cissession.SendCisSessionHealthError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cissession/health/send"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cissessionHealthSendRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cissession.SendCisSessionHealthError,
      },
      options,
    );
  }

  /**
   * Send Cis Session Telemetry
   *
   * @remarks
   * Sends a CIS session telemetry. This API is used by the Amazon Inspector SSM plugin to
   * communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API
   * to start a CIS scan session for the scan ID supplied by the service.
   *
   * @returns Success
   *
   * @throws {@link Cissession.SendCisSessionTelemetryError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  sendCisSessionTelemetry(
    request: Cissession.SendCisSessionTelemetryRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cissession.SendCisSessionTelemetryError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cissession/telemetry/send"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cissessionTelemetrySendRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cissession.SendCisSessionTelemetryError,
      },
      options,
    );
  }

  /**
   * Start Cis Session
   *
   * @remarks
   * Starts a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with
   * the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS
   * scan session for the scan ID supplied by the service.
   *
   * @returns Success
   *
   * @throws {@link Cissession.StartCisSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startCisSession(
    request: Cissession.StartCisSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cissession.StartCisSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cissession/start"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cissessionStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cissession.StartCisSessionError,
      },
      options,
    );
  }

  /**
   * Stop Cis Session
   *
   * @remarks
   * Stops a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with
   * the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to stop a CIS scan
   * session for the scan ID supplied by the service.
   *
   * @returns Success
   *
   * @throws {@link Cissession.StopCisSessionError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopCisSession(
    request: Cissession.StopCisSessionRequest = {},
    options?: RequestOptions,
  ): ApiPromise<Record<string, unknown>, Cissession.StopCisSessionError> {
    return this.#rawClient.execute(
      {
        method: "PUT",
        urlTemplate: this.#servers.default("/cissession/stop"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cissessionStopRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Cissession.StopCisSessionError,
      },
      options,
    );
  }
}

export namespace Cissession {
  export type SendCisSessionHealthRequest = {
    body?: CissessionHealthSendRequest;
  };

  export class SendCisSessionHealthError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendCisSessionHealthError> = [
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

  export type SendCisSessionTelemetryRequest = {
    body?: CissessionTelemetrySendRequest;
  };

  export class SendCisSessionTelemetryError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<SendCisSessionTelemetryError> = [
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

  export type StartCisSessionRequest = {
    body?: CissessionStartRequest;
  };

  export class StartCisSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCisSessionError> = [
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

  export type StopCisSessionRequest = {
    body?: CissessionStopRequest;
  };

  export class StopCisSessionError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopCisSessionError> = [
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
