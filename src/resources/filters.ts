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
import { badRequestExceptionSchema, type BadRequestException } from "../models/bad-request-exception.js";
import { createFilterResponseSchema, type CreateFilterResponse } from "../models/create-filter-response.js";
import { deleteFilterResponseSchema, type DeleteFilterResponse } from "../models/delete-filter-response.js";
import { filtersCreateRequestSchema, type FiltersCreateRequest } from "../models/filters-create-request.js";
import { filtersDeleteRequestSchema, type FiltersDeleteRequest } from "../models/filters-delete-request.js";
import { filtersListRequestSchema, type FiltersListRequest } from "../models/filters-list-request.js";
import { filtersUpdateRequestSchema, type FiltersUpdateRequest } from "../models/filters-update-request.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import { listFiltersResponseSchema, type ListFiltersResponse } from "../models/list-filters-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import { updateFilterResponseSchema, type UpdateFilterResponse } from "../models/update-filter-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Filters {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Filter
   *
   * @remarks
   * Creates a filter resource using specified filter criteria. When the filter action is set to
   * SUPPRESS this action creates a suppression rule.
   *
   * @returns Success
   *
   * @throws {@link Filters.CreateFilterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createFilter(
    request: Filters.CreateFilterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateFilterResponse, Filters.CreateFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/filters/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => filtersCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createFilterResponseSchema },
        errorFactory: Filters.CreateFilterError,
      },
      options,
    );
  }

  /**
   * Delete Filter
   *
   * @remarks
   * Deletes a filter resource.
   *
   * @returns Success
   *
   * @throws {@link Filters.DeleteFilterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteFilter(
    request: Filters.DeleteFilterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteFilterResponse, Filters.DeleteFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/filters/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => filtersDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteFilterResponseSchema },
        errorFactory: Filters.DeleteFilterError,
      },
      options,
    );
  }

  /**
   * List Filters
   *
   * @remarks
   * Lists the filters associated with your account.
   *
   * @returns Success
   *
   * @throws {@link Filters.ListFiltersError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listFilters(
    request: Filters.ListFiltersRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListFiltersResponse, Filters.ListFiltersError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/filters/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => filtersListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listFiltersResponseSchema },
        errorFactory: Filters.ListFiltersError,
      },
      options,
    );
  }

  /**
   * Update Filter
   *
   * @remarks
   * Specifies the action that is to be applied to the findings that match the filter.
   *
   * @returns Success
   *
   * @throws {@link Filters.UpdateFilterError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateFilter(
    request: Filters.UpdateFilterRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateFilterResponse, Filters.UpdateFilterError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/filters/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => filtersUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateFilterResponseSchema },
        errorFactory: Filters.UpdateFilterError,
      },
      options,
    );
  }
}

export namespace Filters {
  export type CreateFilterRequest = {
    body?: FiltersCreateRequest;
  };

  export class CreateFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"badRequestException", BadRequestException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateFilterError> = [
      {
        on: 403,
        kind: "accessDeniedException",
        decode: { kind: "json", schema: accessDeniedExceptionSchema },
      },
      { on: 400, kind: "badRequestException", decode: { kind: "json", schema: badRequestExceptionSchema } },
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
    ];
  }

  export type DeleteFilterRequest = {
    body?: FiltersDeleteRequest;
  };

  export class DeleteFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteFilterError> = [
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

  export type ListFiltersRequest = {
    body?: FiltersListRequest;
  };

  export class ListFiltersError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListFiltersError> = [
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

  export type UpdateFilterRequest = {
    body?: FiltersUpdateRequest;
  };

  export class UpdateFilterError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateFilterError> = [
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
