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
  cisScanConfigurationCreateRequestSchema,
  type CisScanConfigurationCreateRequest,
} from "../models/cis-scan-configuration-create-request.js";
import {
  cisScanConfigurationListRequestSchema,
  type CisScanConfigurationListRequest,
} from "../models/cis-scan-configuration-list-request.js";
import {
  cisScanConfigurationUpdateRequestSchema,
  type CisScanConfigurationUpdateRequest,
} from "../models/cis-scan-configuration-update-request.js";
import { cisScanListRequestSchema, type CisScanListRequest } from "../models/cis-scan-list-request.js";
import {
  cisScanReportGetRequestSchema,
  type CisScanReportGetRequest,
} from "../models/cis-scan-report-get-request.js";
import {
  cisScanResultCheckListRequestSchema,
  type CisScanResultCheckListRequest,
} from "../models/cis-scan-result-check-list-request.js";
import {
  cisScanResultDetailsGetRequestSchema,
  type CisScanResultDetailsGetRequest,
} from "../models/cis-scan-result-details-get-request.js";
import {
  cisScanResultResourceListRequestSchema,
  type CisScanResultResourceListRequest,
} from "../models/cis-scan-result-resource-list-request.js";
import {
  createCisScanConfigurationResponseSchema,
  type CreateCisScanConfigurationResponse,
} from "../models/create-cis-scan-configuration-response.js";
import {
  deleteCisScanConfigurationResponseSchema,
  type DeleteCisScanConfigurationResponse,
} from "../models/delete-cis-scan-configuration-response.js";
import {
  getCisScanReportResponseSchema,
  type GetCisScanReportResponse,
} from "../models/get-cis-scan-report-response.js";
import {
  getCisScanResultDetailsResponseSchema,
  type GetCisScanResultDetailsResponse,
} from "../models/get-cis-scan-result-details-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCisScanConfigurationsResponseSchema,
  type ListCisScanConfigurationsResponse,
} from "../models/list-cis-scan-configurations-response.js";
import {
  listCisScanResultsAggregatedByChecksResponseSchema,
  type ListCisScanResultsAggregatedByChecksResponse,
} from "../models/list-cis-scan-results-aggregated-by-checks-response.js";
import {
  listCisScanResultsAggregatedByTargetResourceResponseSchema,
  type ListCisScanResultsAggregatedByTargetResourceResponse,
} from "../models/list-cis-scan-results-aggregated-by-target-resource-response.js";
import { listCisScansResponseSchema, type ListCisScansResponse } from "../models/list-cis-scans-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCisScanConfigurationResponseSchema,
  type UpdateCisScanConfigurationResponse,
} from "../models/update-cis-scan-configuration-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Cis {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Cis Scan Configuration
   *
   * @remarks
   * Creates a CIS scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Cis.CreateCisScanConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCisScanConfiguration(
    request: Cis.CreateCisScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCisScanConfigurationResponse, Cis.CreateCisScanConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-configuration/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanConfigurationCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCisScanConfigurationResponseSchema },
        errorFactory: Cis.CreateCisScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Cis Scan Configuration
   *
   * @remarks
   * Deletes a CIS scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Cis.DeleteCisScanConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCisScanConfiguration(
    request: Cis.DeleteCisScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteCisScanConfigurationResponse, Cis.DeleteCisScanConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-configuration/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => deleteCisScanConfigurationResponseSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteCisScanConfigurationResponseSchema },
        errorFactory: Cis.DeleteCisScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Cis Scan Report
   *
   * @remarks
   * Retrieves a CIS scan report.
   *
   * @returns Success
   *
   * @throws {@link Cis.GetCisScanReportError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCisScanReport(
    request: Cis.GetCisScanReportRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCisScanReportResponse, Cis.GetCisScanReportError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan/report/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanReportGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCisScanReportResponseSchema },
        errorFactory: Cis.GetCisScanReportError,
      },
      options,
    );
  }

  /**
   * Get Cis Scan Result Details
   *
   * @remarks
   * Retrieves CIS scan result details.
   *
   * @returns Success
   *
   * @throws {@link Cis.GetCisScanResultDetailsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCisScanResultDetails(
    request: Cis.GetCisScanResultDetailsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCisScanResultDetailsResponse, Cis.GetCisScanResultDetailsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-result/details/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanResultDetailsGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCisScanResultDetailsResponseSchema },
        errorFactory: Cis.GetCisScanResultDetailsError,
      },
      options,
    );
  }

  /**
   * List Cis Scan Configurations
   *
   * @remarks
   * Lists CIS scan configurations.
   *
   * @returns Success
   *
   * @throws {@link Cis.ListCisScanConfigurationsError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCisScanConfigurations(
    request: Cis.ListCisScanConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCisScanConfigurationsResponse, Cis.ListCisScanConfigurationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-configuration/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanConfigurationListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCisScanConfigurationsResponseSchema },
        errorFactory: Cis.ListCisScanConfigurationsError,
      },
      options,
    );
  }

  /**
   * List Cis Scan Results Aggregated By Checks
   *
   * @remarks
   * Lists scan results aggregated by checks.
   *
   * @returns Success
   *
   * @throws {@link Cis.ListCisScanResultsAggregatedByChecksError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCisScanResultsAggregatedByChecks(
    request: Cis.ListCisScanResultsAggregatedByChecksRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCisScanResultsAggregatedByChecksResponse, Cis.ListCisScanResultsAggregatedByChecksError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-result/check/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanResultCheckListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCisScanResultsAggregatedByChecksResponseSchema },
        errorFactory: Cis.ListCisScanResultsAggregatedByChecksError,
      },
      options,
    );
  }

  /**
   * List Cis Scan Results Aggregated By Target Resource
   *
   * @remarks
   * Lists scan results aggregated by a target resource.
   *
   * @returns Success
   *
   * @throws {@link Cis.ListCisScanResultsAggregatedByTargetResourceError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCisScanResultsAggregatedByTargetResource(
    request: Cis.ListCisScanResultsAggregatedByTargetResourceRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCisScanResultsAggregatedByTargetResourceResponse,
    Cis.ListCisScanResultsAggregatedByTargetResourceError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-result/resource/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanResultResourceListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCisScanResultsAggregatedByTargetResourceResponseSchema },
        errorFactory: Cis.ListCisScanResultsAggregatedByTargetResourceError,
      },
      options,
    );
  }

  /**
   * List Cis Scans
   *
   * @remarks
   * Returns a CIS scan list.
   *
   * @returns Success
   *
   * @throws {@link Cis.ListCisScansError} when the API answers with an error status — narrow on
   * `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCisScans(
    request: Cis.ListCisScansRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCisScansResponse, Cis.ListCisScansError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCisScansResponseSchema },
        errorFactory: Cis.ListCisScansError,
      },
      options,
    );
  }

  /**
   * Update Cis Scan Configuration
   *
   * @remarks
   * Updates a CIS scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Cis.UpdateCisScanConfigurationError} when the API answers with an error status —
   * narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCisScanConfiguration(
    request: Cis.UpdateCisScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateCisScanConfigurationResponse, Cis.UpdateCisScanConfigurationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/cis/scan-configuration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => cisScanConfigurationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCisScanConfigurationResponseSchema },
        errorFactory: Cis.UpdateCisScanConfigurationError,
      },
      options,
    );
  }
}

export namespace Cis {
  export type CreateCisScanConfigurationRequest = {
    body?: CisScanConfigurationCreateRequest;
  };

  export class CreateCisScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCisScanConfigurationError> = [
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

  export type DeleteCisScanConfigurationRequest = {
    body?: DeleteCisScanConfigurationResponse;
  };

  export class DeleteCisScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCisScanConfigurationError> = [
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

  export type GetCisScanReportRequest = {
    body?: CisScanReportGetRequest;
  };

  export class GetCisScanReportError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCisScanReportError> = [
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

  export type GetCisScanResultDetailsRequest = {
    body?: CisScanResultDetailsGetRequest;
  };

  export class GetCisScanResultDetailsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCisScanResultDetailsError> = [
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

  export type ListCisScanConfigurationsRequest = {
    body?: CisScanConfigurationListRequest;
  };

  export class ListCisScanConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCisScanConfigurationsError> = [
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

  export type ListCisScanResultsAggregatedByChecksRequest = {
    body?: CisScanResultCheckListRequest;
  };

  export class ListCisScanResultsAggregatedByChecksError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCisScanResultsAggregatedByChecksError> = [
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

  export type ListCisScanResultsAggregatedByTargetResourceRequest = {
    body?: CisScanResultResourceListRequest;
  };

  export class ListCisScanResultsAggregatedByTargetResourceError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCisScanResultsAggregatedByTargetResourceError> = [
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

  export type ListCisScansRequest = {
    body?: CisScanListRequest;
  };

  export class ListCisScansError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCisScansError> = [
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

  export type UpdateCisScanConfigurationRequest = {
    body?: CisScanConfigurationUpdateRequest;
  };

  export class UpdateCisScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCisScanConfigurationError> = [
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
