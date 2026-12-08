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
  ec2DeepinspectionconfigurationOrgUpdateRequestSchema,
  type Ec2DeepinspectionconfigurationOrgUpdateRequest,
} from "../models/ec2-deepinspectionconfiguration-org-update-request.js";
import {
  ec2DeepinspectionconfigurationUpdateRequestSchema,
  type Ec2DeepinspectionconfigurationUpdateRequest,
} from "../models/ec2-deepinspectionconfiguration-update-request.js";
import {
  getEc2DeepInspectionConfigurationResponseSchema,
  type GetEc2DeepInspectionConfigurationResponse,
} from "../models/get-ec2-deep-inspection-configuration-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateEc2DeepInspectionConfigurationResponseSchema,
  type UpdateEc2DeepInspectionConfigurationResponse,
} from "../models/update-ec2-deep-inspection-configuration-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Ec2Deepinspectionconfiguration {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Get Ec2Deep Inspection Configuration
   *
   * @remarks
   * Retrieves the activation status of Amazon Inspector deep inspection and custom paths associated
   * with your account.
   *
   * @returns Success
   *
   * @throws {@link Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getEc2DeepInspectionConfiguration(
    options?: RequestOptions,
  ): ApiPromise<
    GetEc2DeepInspectionConfigurationResponse,
    Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ec2deepinspectionconfiguration/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getEc2DeepInspectionConfigurationResponseSchema },
        errorFactory: Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Ec2Deep Inspection Configuration
   *
   * @remarks
   * Activates, deactivates Amazon Inspector deep inspection, or updates custom paths for your
   * account.
   *
   * @returns Success
   *
   * @throws {@link Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError} when
   * the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateEc2DeepInspectionConfiguration(
    request: Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    UpdateEc2DeepInspectionConfigurationResponse,
    Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ec2deepinspectionconfiguration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ec2DeepinspectionconfigurationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateEc2DeepInspectionConfigurationResponseSchema },
        errorFactory: Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError,
      },
      options,
    );
  }

  /**
   * Update Org Ec2Deep Inspection Configuration
   *
   * @remarks
   * Updates the Amazon Inspector deep inspection custom paths for your organization. You must be an
   * Amazon Inspector delegated administrator to use this API.
   *
   * @returns Success
   *
   * @throws {@link Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError}
   * when the API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateOrgEc2DeepInspectionConfiguration(
    request: Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    Record<string, unknown>,
    Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ec2deepinspectionconfiguration/org/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ec2DeepinspectionconfigurationOrgUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: s.record(s.string(), s.unknown()) },
        errorFactory: Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError,
      },
      options,
    );
  }
}

export namespace Ec2Deepinspectionconfiguration {
  export class GetEc2DeepInspectionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetEc2DeepInspectionConfigurationError> = [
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
    ];
  }

  export type UpdateEc2DeepInspectionConfigurationRequest = {
    body?: Ec2DeepinspectionconfigurationUpdateRequest;
  };

  export class UpdateEc2DeepInspectionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateEc2DeepInspectionConfigurationError> = [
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

  export type UpdateOrgEc2DeepInspectionConfigurationRequest = {
    body?: Ec2DeepinspectionconfigurationOrgUpdateRequest;
  };

  export class UpdateOrgEc2DeepInspectionConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateOrgEc2DeepInspectionConfigurationError> = [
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
