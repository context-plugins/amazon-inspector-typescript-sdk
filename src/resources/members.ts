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
  associateMemberResponseSchema,
  type AssociateMemberResponse,
} from "../models/associate-member-response.js";
import {
  disassociateMemberResponseSchema,
  type DisassociateMemberResponse,
} from "../models/disassociate-member-response.js";
import { getMemberResponseSchema, type GetMemberResponse } from "../models/get-member-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listMembersResponseSchema, type ListMembersResponse } from "../models/list-members-response.js";
import {
  membersAssociateRequestSchema,
  type MembersAssociateRequest,
} from "../models/members-associate-request.js";
import {
  membersDisassociateRequestSchema,
  type MembersDisassociateRequest,
} from "../models/members-disassociate-request.js";
import { membersGetRequestSchema, type MembersGetRequest } from "../models/members-get-request.js";
import { membersListRequestSchema, type MembersListRequest } from "../models/members-list-request.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Members {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Associate Member
   *
   * @remarks
   * Associates an Amazon Web Services account with an Amazon Inspector delegated administrator. An
   * HTTP 200 response indicates the association was successfully started, but doesn’t indicate
   * whether it was completed. You can check if the association completed by using ListMembers for
   * multiple accounts or GetMembers for a single account.
   *
   * @returns Success
   *
   * @throws {@link Members.AssociateMemberError} when the API answers with an error status — narrow
   * on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  associateMember(
    request: Members.AssociateMemberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<AssociateMemberResponse, Members.AssociateMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/members/associate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membersAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: associateMemberResponseSchema },
        errorFactory: Members.AssociateMemberError,
      },
      options,
    );
  }

  /**
   * Disassociate Member
   *
   * @remarks
   * Disassociates a member account from an Amazon Inspector delegated administrator.
   *
   * @returns Success
   *
   * @throws {@link Members.DisassociateMemberError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  disassociateMember(
    request: Members.DisassociateMemberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DisassociateMemberResponse, Members.DisassociateMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/members/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membersDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: disassociateMemberResponseSchema },
        errorFactory: Members.DisassociateMemberError,
      },
      options,
    );
  }

  /**
   * Get Member
   *
   * @remarks
   * Gets member information for your organization.
   *
   * @returns Success
   *
   * @throws {@link Members.GetMemberError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getMember(
    request: Members.GetMemberRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetMemberResponse, Members.GetMemberError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/members/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membersGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getMemberResponseSchema },
        errorFactory: Members.GetMemberError,
      },
      options,
    );
  }

  /**
   * List Members
   *
   * @remarks
   * List members associated with the Amazon Inspector delegated administrator for your
   * organization.
   *
   * @returns Success
   *
   * @throws {@link Members.ListMembersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listMembers(
    request: Members.ListMembersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListMembersResponse, Members.ListMembersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/members/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => membersListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listMembersResponseSchema },
        errorFactory: Members.ListMembersError,
      },
      options,
    );
  }
}

export namespace Members {
  export type AssociateMemberRequest = {
    body?: MembersAssociateRequest;
  };

  export class AssociateMemberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<AssociateMemberError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DisassociateMemberRequest = {
    body?: MembersDisassociateRequest;
  };

  export class DisassociateMemberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DisassociateMemberError> = [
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

  export type GetMemberRequest = {
    body?: MembersGetRequest;
  };

  export class GetMemberError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetMemberError> = [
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

  export type ListMembersRequest = {
    body?: MembersListRequest;
  };

  export class ListMembersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListMembersError> = [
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
