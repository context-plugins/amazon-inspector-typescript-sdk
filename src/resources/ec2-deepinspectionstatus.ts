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
  batchGetMemberEc2DeepInspectionStatusResponseSchema,
  type BatchGetMemberEc2DeepInspectionStatusResponse,
} from "../models/batch-get-member-ec2-deep-inspection-status-response.js";
import {
  batchUpdateMemberEc2DeepInspectionStatusResponseSchema,
  type BatchUpdateMemberEc2DeepInspectionStatusResponse,
} from "../models/batch-update-member-ec2-deep-inspection-status-response.js";
import {
  ec2DeepinspectionstatusMemberBatchGetRequestSchema,
  type Ec2DeepinspectionstatusMemberBatchGetRequest,
} from "../models/ec2-deepinspectionstatus-member-batch-get-request.js";
import {
  ec2DeepinspectionstatusMemberBatchUpdateRequestSchema,
  type Ec2DeepinspectionstatusMemberBatchUpdateRequest,
} from "../models/ec2-deepinspectionstatus-member-batch-update-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Ec2Deepinspectionstatus {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Get Member Ec2Deep Inspection Status
   *
   * @remarks
   * Retrieves Amazon Inspector deep inspection activation status of multiple member accounts within
   * your organization. You must be the delegated administrator of an organization in Amazon
   * Inspector to use this API.
   *
   * @returns Success
   *
   * @throws {@link Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchGetMemberEc2DeepInspectionStatus(
    request: Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchGetMemberEc2DeepInspectionStatusResponse,
    Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ec2deepinspectionstatus/member/batch/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ec2DeepinspectionstatusMemberBatchGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchGetMemberEc2DeepInspectionStatusResponseSchema },
        errorFactory: Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError,
      },
      options,
    );
  }

  /**
   * Batch Update Member Ec2Deep Inspection Status
   *
   * @remarks
   * Activates or deactivates Amazon Inspector deep inspection for the provided member accounts in
   * your organization. You must be the delegated administrator of an organization in Amazon
   * Inspector to use this API.
   *
   * @returns Success
   *
   * @throws {@link Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError} when the
   * API answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchUpdateMemberEc2DeepInspectionStatus(
    request: Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchUpdateMemberEc2DeepInspectionStatusResponse,
    Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/ec2deepinspectionstatus/member/batch/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => ec2DeepinspectionstatusMemberBatchUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchUpdateMemberEc2DeepInspectionStatusResponseSchema },
        errorFactory: Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError,
      },
      options,
    );
  }
}

export namespace Ec2Deepinspectionstatus {
  export type BatchGetMemberEc2DeepInspectionStatusRequest = {
    body?: Ec2DeepinspectionstatusMemberBatchGetRequest;
  };

  export class BatchGetMemberEc2DeepInspectionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchGetMemberEc2DeepInspectionStatusError> = [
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

  export type BatchUpdateMemberEc2DeepInspectionStatusRequest = {
    body?: Ec2DeepinspectionstatusMemberBatchUpdateRequest;
  };

  export class BatchUpdateMemberEc2DeepInspectionStatusError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchUpdateMemberEc2DeepInspectionStatusError> = [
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
