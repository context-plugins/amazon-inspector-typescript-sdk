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
  delegatedadminaccountsDisableRequestSchema,
  type DelegatedadminaccountsDisableRequest,
} from "../models/delegatedadminaccounts-disable-request.js";
import {
  delegatedadminaccountsEnableRequestSchema,
  type DelegatedadminaccountsEnableRequest,
} from "../models/delegatedadminaccounts-enable-request.js";
import {
  delegatedadminaccountsListRequestSchema,
  type DelegatedadminaccountsListRequest,
} from "../models/delegatedadminaccounts-list-request.js";
import {
  disableDelegatedAdminAccountResponseSchema,
  type DisableDelegatedAdminAccountResponse,
} from "../models/disable-delegated-admin-account-response.js";
import {
  enableDelegatedAdminAccountResponseSchema,
  type EnableDelegatedAdminAccountResponse,
} from "../models/enable-delegated-admin-account-response.js";
import {
  getDelegatedAdminAccountResponseSchema,
  type GetDelegatedAdminAccountResponse,
} from "../models/get-delegated-admin-account-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listDelegatedAdminAccountsResponseSchema,
  type ListDelegatedAdminAccountsResponse,
} from "../models/list-delegated-admin-accounts-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Delegatedadminaccounts {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Disable Delegated Admin Account
   *
   * @remarks
   * Disables the Amazon Inspector delegated administrator for your organization.
   *
   * @returns Success
   *
   * @throws {@link Delegatedadminaccounts.DisableDelegatedAdminAccountError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disableDelegatedAdminAccount(
    request: Delegatedadminaccounts.DisableDelegatedAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DisableDelegatedAdminAccountResponse,
    Delegatedadminaccounts.DisableDelegatedAdminAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delegatedadminaccounts/disable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => delegatedadminaccountsDisableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disableDelegatedAdminAccountResponseSchema },
        errorFactory: Delegatedadminaccounts.DisableDelegatedAdminAccountError,
      },
      options,
    );
  }

  /**
   * Enable Delegated Admin Account
   *
   * @remarks
   * Enables the Amazon Inspector delegated administrator for your Organizations organization.
   *
   * @returns Success
   *
   * @throws {@link Delegatedadminaccounts.EnableDelegatedAdminAccountError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  enableDelegatedAdminAccount(
    request: Delegatedadminaccounts.EnableDelegatedAdminAccountRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    EnableDelegatedAdminAccountResponse,
    Delegatedadminaccounts.EnableDelegatedAdminAccountError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delegatedadminaccounts/enable"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => delegatedadminaccountsEnableRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: enableDelegatedAdminAccountResponseSchema },
        errorFactory: Delegatedadminaccounts.EnableDelegatedAdminAccountError,
      },
      options,
    );
  }

  /**
   * Get Delegated Admin Account
   *
   * @remarks
   * Retrieves information about the Amazon Inspector delegated administrator for your organization.
   *
   * @returns Success
   *
   * @throws {@link Delegatedadminaccounts.GetDelegatedAdminAccountError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getDelegatedAdminAccount(
    options?: RequestOptions,
  ): ApiPromise<GetDelegatedAdminAccountResponse, Delegatedadminaccounts.GetDelegatedAdminAccountError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delegatedadminaccounts/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: getDelegatedAdminAccountResponseSchema },
        errorFactory: Delegatedadminaccounts.GetDelegatedAdminAccountError,
      },
      options,
    );
  }

  /**
   * List Delegated Admin Accounts
   *
   * @remarks
   * Lists information about the Amazon Inspector delegated administrator of your organization.
   *
   * @returns Success
   *
   * @throws {@link Delegatedadminaccounts.ListDelegatedAdminAccountsError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listDelegatedAdminAccounts(
    request: Delegatedadminaccounts.ListDelegatedAdminAccountsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListDelegatedAdminAccountsResponse, Delegatedadminaccounts.ListDelegatedAdminAccountsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/delegatedadminaccounts/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => delegatedadminaccountsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listDelegatedAdminAccountsResponseSchema },
        errorFactory: Delegatedadminaccounts.ListDelegatedAdminAccountsError,
      },
      options,
    );
  }
}

export namespace Delegatedadminaccounts {
  export type DisableDelegatedAdminAccountRequest = {
    body?: DelegatedadminaccountsDisableRequest;
  };

  export class DisableDelegatedAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisableDelegatedAdminAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type EnableDelegatedAdminAccountRequest = {
    body?: DelegatedadminaccountsEnableRequest;
  };

  export class EnableDelegatedAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<EnableDelegatedAdminAccountError> = [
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
      {
        on: 404,
        kind: "resourceNotFoundException",
        decode: { kind: "json", schema: resourceNotFoundExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export class GetDelegatedAdminAccountError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetDelegatedAdminAccountError> = [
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

  export type ListDelegatedAdminAccountsRequest = {
    body?: DelegatedadminaccountsListRequest;
  };

  export class ListDelegatedAdminAccountsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListDelegatedAdminAccountsError> = [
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
