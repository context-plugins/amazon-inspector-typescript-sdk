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
  batchAssociateCodeSecurityScanConfigurationResponseSchema,
  type BatchAssociateCodeSecurityScanConfigurationResponse,
} from "../models/batch-associate-code-security-scan-configuration-response.js";
import {
  batchDisassociateCodeSecurityScanConfigurationResponseSchema,
  type BatchDisassociateCodeSecurityScanConfigurationResponse,
} from "../models/batch-disassociate-code-security-scan-configuration-response.js";
import {
  codesecurityIntegrationCreateRequestSchema,
  type CodesecurityIntegrationCreateRequest,
} from "../models/codesecurity-integration-create-request.js";
import {
  codesecurityIntegrationDeleteRequestSchema,
  type CodesecurityIntegrationDeleteRequest,
} from "../models/codesecurity-integration-delete-request.js";
import {
  codesecurityIntegrationGetRequestSchema,
  type CodesecurityIntegrationGetRequest,
} from "../models/codesecurity-integration-get-request.js";
import {
  codesecurityIntegrationUpdateRequestSchema,
  type CodesecurityIntegrationUpdateRequest,
} from "../models/codesecurity-integration-update-request.js";
import {
  codesecurityScanConfigurationAssociationsListRequestSchema,
  type CodesecurityScanConfigurationAssociationsListRequest,
} from "../models/codesecurity-scan-configuration-associations-list-request.js";
import {
  codesecurityScanConfigurationBatchAssociateRequestSchema,
  type CodesecurityScanConfigurationBatchAssociateRequest,
} from "../models/codesecurity-scan-configuration-batch-associate-request.js";
import {
  codesecurityScanConfigurationBatchDisassociateRequestSchema,
  type CodesecurityScanConfigurationBatchDisassociateRequest,
} from "../models/codesecurity-scan-configuration-batch-disassociate-request.js";
import {
  codesecurityScanConfigurationCreateRequestSchema,
  type CodesecurityScanConfigurationCreateRequest,
} from "../models/codesecurity-scan-configuration-create-request.js";
import {
  codesecurityScanConfigurationDeleteRequestSchema,
  type CodesecurityScanConfigurationDeleteRequest,
} from "../models/codesecurity-scan-configuration-delete-request.js";
import {
  codesecurityScanConfigurationGetRequestSchema,
  type CodesecurityScanConfigurationGetRequest,
} from "../models/codesecurity-scan-configuration-get-request.js";
import {
  codesecurityScanConfigurationUpdateRequestSchema,
  type CodesecurityScanConfigurationUpdateRequest,
} from "../models/codesecurity-scan-configuration-update-request.js";
import {
  codesecurityScanGetRequestSchema,
  type CodesecurityScanGetRequest,
} from "../models/codesecurity-scan-get-request.js";
import {
  codesecurityScanStartRequestSchema,
  type CodesecurityScanStartRequest,
} from "../models/codesecurity-scan-start-request.js";
import { conflictExceptionSchema, type ConflictException } from "../models/conflict-exception.js";
import {
  createCodeSecurityIntegrationResponseSchema,
  type CreateCodeSecurityIntegrationResponse,
} from "../models/create-code-security-integration-response.js";
import {
  createCodeSecurityScanConfigurationResponseSchema,
  type CreateCodeSecurityScanConfigurationResponse,
} from "../models/create-code-security-scan-configuration-response.js";
import {
  deleteCodeSecurityIntegrationResponseSchema,
  type DeleteCodeSecurityIntegrationResponse,
} from "../models/delete-code-security-integration-response.js";
import {
  deleteCodeSecurityScanConfigurationResponseSchema,
  type DeleteCodeSecurityScanConfigurationResponse,
} from "../models/delete-code-security-scan-configuration-response.js";
import {
  getCodeSecurityIntegrationResponseSchema,
  type GetCodeSecurityIntegrationResponse,
} from "../models/get-code-security-integration-response.js";
import {
  getCodeSecurityScanConfigurationResponseSchema,
  type GetCodeSecurityScanConfigurationResponse,
} from "../models/get-code-security-scan-configuration-response.js";
import {
  getCodeSecurityScanResponseSchema,
  type GetCodeSecurityScanResponse,
} from "../models/get-code-security-scan-response.js";
import {
  internalServerExceptionSchema,
  type InternalServerException,
} from "../models/internal-server-exception.js";
import {
  listCodeSecurityIntegrationsResponseSchema,
  type ListCodeSecurityIntegrationsResponse,
} from "../models/list-code-security-integrations-response.js";
import {
  listCodeSecurityScanConfigurationAssociationsResponseSchema,
  type ListCodeSecurityScanConfigurationAssociationsResponse,
} from "../models/list-code-security-scan-configuration-associations-response.js";
import {
  listCodeSecurityScanConfigurationsResponseSchema,
  type ListCodeSecurityScanConfigurationsResponse,
} from "../models/list-code-security-scan-configurations-response.js";
import {
  resourceNotFoundExceptionSchema,
  type ResourceNotFoundException,
} from "../models/resource-not-found-exception.js";
import {
  serviceQuotaExceededExceptionSchema,
  type ServiceQuotaExceededException,
} from "../models/service-quota-exceeded-exception.js";
import {
  startCodeSecurityScanResponseSchema,
  type StartCodeSecurityScanResponse,
} from "../models/start-code-security-scan-response.js";
import { throttlingExceptionSchema, type ThrottlingException } from "../models/throttling-exception.js";
import {
  updateCodeSecurityIntegrationResponseSchema,
  type UpdateCodeSecurityIntegrationResponse,
} from "../models/update-code-security-integration-response.js";
import {
  updateCodeSecurityScanConfigurationResponseSchema,
  type UpdateCodeSecurityScanConfigurationResponse,
} from "../models/update-code-security-scan-configuration-response.js";
import { validationExceptionSchema, type ValidationException } from "../models/validation-exception.js";
import type { Servers } from "../servers.js";

export class Codesecurity {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Batch Associate Code Security Scan Configuration
   *
   * @remarks
   * Associates multiple code repositories with an Amazon Inspector code security scan
   * configuration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.BatchAssociateCodeSecurityScanConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchAssociateCodeSecurityScanConfiguration(
    request: Codesecurity.BatchAssociateCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchAssociateCodeSecurityScanConfigurationResponse,
    Codesecurity.BatchAssociateCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/batch/associate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationBatchAssociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchAssociateCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.BatchAssociateCodeSecurityScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Batch Disassociate Code Security Scan Configuration
   *
   * @remarks
   * Disassociates multiple code repositories from an Amazon Inspector code security scan
   * configuration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  batchDisassociateCodeSecurityScanConfiguration(
    request: Codesecurity.BatchDisassociateCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    BatchDisassociateCodeSecurityScanConfigurationResponse,
    Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/batch/disassociate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationBatchDisassociateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: batchDisassociateCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Create Code Security Integration
   *
   * @remarks
   * Creates a code security integration with a source code repository provider. After calling the
   * CreateCodeSecurityIntegration operation, you complete authentication and authorization with
   * your provider. Next you call the UpdateCodeSecurityIntegration operation to provide the details
   * to complete the integration setup
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.CreateCodeSecurityIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCodeSecurityIntegration(
    request: Codesecurity.CreateCodeSecurityIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<CreateCodeSecurityIntegrationResponse, Codesecurity.CreateCodeSecurityIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/integration/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityIntegrationCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCodeSecurityIntegrationResponseSchema },
        errorFactory: Codesecurity.CreateCodeSecurityIntegrationError,
      },
      options,
    );
  }

  /**
   * Create Code Security Scan Configuration
   *
   * @remarks
   * Creates a scan configuration for code security scanning.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.CreateCodeSecurityScanConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createCodeSecurityScanConfiguration(
    request: Codesecurity.CreateCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    CreateCodeSecurityScanConfigurationResponse,
    Codesecurity.CreateCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/create"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationCreateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: createCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.CreateCodeSecurityScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Delete Code Security Integration
   *
   * @remarks
   * Deletes a code security integration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.DeleteCodeSecurityIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCodeSecurityIntegration(
    request: Codesecurity.DeleteCodeSecurityIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<DeleteCodeSecurityIntegrationResponse, Codesecurity.DeleteCodeSecurityIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/integration/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityIntegrationDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteCodeSecurityIntegrationResponseSchema },
        errorFactory: Codesecurity.DeleteCodeSecurityIntegrationError,
      },
      options,
    );
  }

  /**
   * Delete Code Security Scan Configuration
   *
   * @remarks
   * Deletes a code security scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.DeleteCodeSecurityScanConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteCodeSecurityScanConfiguration(
    request: Codesecurity.DeleteCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    DeleteCodeSecurityScanConfigurationResponse,
    Codesecurity.DeleteCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/delete"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationDeleteRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: deleteCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.DeleteCodeSecurityScanConfigurationError,
      },
      options,
    );
  }

  /**
   * Get Code Security Integration
   *
   * @remarks
   * Retrieves information about a code security integration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.GetCodeSecurityIntegrationError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCodeSecurityIntegration(
    request: Codesecurity.GetCodeSecurityIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCodeSecurityIntegrationResponse, Codesecurity.GetCodeSecurityIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/integration/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityIntegrationGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCodeSecurityIntegrationResponseSchema },
        errorFactory: Codesecurity.GetCodeSecurityIntegrationError,
      },
      options,
    );
  }

  /**
   * Get Code Security Scan
   *
   * @remarks
   * Retrieves information about a specific code security scan.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.GetCodeSecurityScanError} when the API answers with an error status
   * — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCodeSecurityScan(
    request: Codesecurity.GetCodeSecurityScanRequest = {},
    options?: RequestOptions,
  ): ApiPromise<GetCodeSecurityScanResponse, Codesecurity.GetCodeSecurityScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCodeSecurityScanResponseSchema },
        errorFactory: Codesecurity.GetCodeSecurityScanError,
      },
      options,
    );
  }

  /**
   * Get Code Security Scan Configuration
   *
   * @remarks
   * Retrieves information about a code security scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.GetCodeSecurityScanConfigurationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  getCodeSecurityScanConfiguration(
    request: Codesecurity.GetCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    GetCodeSecurityScanConfigurationResponse,
    Codesecurity.GetCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/get"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationGetRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: getCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.GetCodeSecurityScanConfigurationError,
      },
      options,
    );
  }

  /**
   * List Code Security Integrations
   *
   * @remarks
   * Lists all code security integrations in your account.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.ListCodeSecurityIntegrationsError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCodeSecurityIntegrations(
    request: Codesecurity.ListCodeSecurityIntegrationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<ListCodeSecurityIntegrationsResponse, Codesecurity.ListCodeSecurityIntegrationsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/integration/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCodeSecurityIntegrationsResponseSchema },
        errorFactory: Codesecurity.ListCodeSecurityIntegrationsError,
      },
      options,
    );
  }

  /**
   * List Code Security Scan Configuration Associations
   *
   * @remarks
   * Lists the associations between code repositories and Amazon Inspector code security scan
   * configurations.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.ListCodeSecurityScanConfigurationAssociationsError} when the API
   * answers with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCodeSecurityScanConfigurationAssociations(
    request: Codesecurity.ListCodeSecurityScanConfigurationAssociationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCodeSecurityScanConfigurationAssociationsResponse,
    Codesecurity.ListCodeSecurityScanConfigurationAssociationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/associations/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationAssociationsListRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: listCodeSecurityScanConfigurationAssociationsResponseSchema },
        errorFactory: Codesecurity.ListCodeSecurityScanConfigurationAssociationsError,
      },
      options,
    );
  }

  /**
   * List Code Security Scan Configurations
   *
   * @remarks
   * Lists all code security scan configurations in your account.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.ListCodeSecurityScanConfigurationsError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listCodeSecurityScanConfigurations(
    request: Codesecurity.ListCodeSecurityScanConfigurationsRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    ListCodeSecurityScanConfigurationsResponse,
    Codesecurity.ListCodeSecurityScanConfigurationsError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/list"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [
          { name: "nextToken", value: request.nextToken, schema: s.optional(s.string()) },
          { name: "maxResults", value: request.maxResults, schema: s.optional(s.int()) },
        ],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: { kind: "empty" },
      },
      {
        success: { kind: "json", schema: listCodeSecurityScanConfigurationsResponseSchema },
        errorFactory: Codesecurity.ListCodeSecurityScanConfigurationsError,
      },
      options,
    );
  }

  /**
   * Start Code Security Scan
   *
   * @remarks
   * Initiates a code security scan on a specified repository.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.StartCodeSecurityScanError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startCodeSecurityScan(
    request: Codesecurity.StartCodeSecurityScanRequest = {},
    options?: RequestOptions,
  ): ApiPromise<StartCodeSecurityScanResponse, Codesecurity.StartCodeSecurityScanError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan/start"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanStartRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: startCodeSecurityScanResponseSchema },
        errorFactory: Codesecurity.StartCodeSecurityScanError,
      },
      options,
    );
  }

  /**
   * Update Code Security Integration
   *
   * @remarks
   * Updates an existing code security integration. After calling the CreateCodeSecurityIntegration
   * operation, you complete authentication and authorization with your provider. Next you call the
   * UpdateCodeSecurityIntegration operation to provide the details to complete the integration
   * setup
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.UpdateCodeSecurityIntegrationError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCodeSecurityIntegration(
    request: Codesecurity.UpdateCodeSecurityIntegrationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<UpdateCodeSecurityIntegrationResponse, Codesecurity.UpdateCodeSecurityIntegrationError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/integration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityIntegrationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCodeSecurityIntegrationResponseSchema },
        errorFactory: Codesecurity.UpdateCodeSecurityIntegrationError,
      },
      options,
    );
  }

  /**
   * Update Code Security Scan Configuration
   *
   * @remarks
   * Updates an existing code security scan configuration.
   *
   * @returns Success
   *
   * @throws {@link Codesecurity.UpdateCodeSecurityScanConfigurationError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  updateCodeSecurityScanConfiguration(
    request: Codesecurity.UpdateCodeSecurityScanConfigurationRequest = {},
    options?: RequestOptions,
  ): ApiPromise<
    UpdateCodeSecurityScanConfigurationResponse,
    Codesecurity.UpdateCodeSecurityScanConfigurationError
  > {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.default("/codesecurity/scan-configuration/update"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [{ name: "Idempotency-Key", value: uuid(), schema: s.string() }],
        body: {
          kind: "json",
          value: request.body,
          schema: s.optional(s.lazy(() => codesecurityScanConfigurationUpdateRequestSchema)),
        },
      },
      {
        success: { kind: "json", schema: updateCodeSecurityScanConfigurationResponseSchema },
        errorFactory: Codesecurity.UpdateCodeSecurityScanConfigurationError,
      },
      options,
    );
  }
}

export namespace Codesecurity {
  export type BatchAssociateCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationBatchAssociateRequest;
  };

  export class BatchAssociateCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchAssociateCodeSecurityScanConfigurationError> = [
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

  export type BatchDisassociateCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationBatchDisassociateRequest;
  };

  export class BatchDisassociateCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<BatchDisassociateCodeSecurityScanConfigurationError> = [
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

  export type CreateCodeSecurityIntegrationRequest = {
    body?: CodesecurityIntegrationCreateRequest;
  };

  export class CreateCodeSecurityIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCodeSecurityIntegrationError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type CreateCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationCreateRequest;
  };

  export class CreateCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"serviceQuotaExceededException", ServiceQuotaExceededException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateCodeSecurityScanConfigurationError> = [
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
        on: 402,
        kind: "serviceQuotaExceededException",
        decode: { kind: "json", schema: serviceQuotaExceededExceptionSchema },
      },
      { on: 429, kind: "throttlingException", decode: { kind: "json", schema: throttlingExceptionSchema } },
      { on: 400, kind: "validationException", decode: { kind: "json", schema: validationExceptionSchema } },
    ];
  }

  export type DeleteCodeSecurityIntegrationRequest = {
    body?: CodesecurityIntegrationDeleteRequest;
  };

  export class DeleteCodeSecurityIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCodeSecurityIntegrationError> = [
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

  export type DeleteCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationDeleteRequest;
  };

  export class DeleteCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteCodeSecurityScanConfigurationError> = [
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

  export type GetCodeSecurityIntegrationRequest = {
    body?: CodesecurityIntegrationGetRequest;
  };

  export class GetCodeSecurityIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCodeSecurityIntegrationError> = [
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

  export type GetCodeSecurityScanRequest = {
    body?: CodesecurityScanGetRequest;
  };

  export class GetCodeSecurityScanError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCodeSecurityScanError> = [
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

  export type GetCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationGetRequest;
  };

  export class GetCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<GetCodeSecurityScanConfigurationError> = [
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

  export type ListCodeSecurityIntegrationsRequest = {
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request. For subsequent calls, use the NextToken value
     * returned from the previous request to continue listing results after the first page.
     */
    nextToken?: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
  };

  export class ListCodeSecurityIntegrationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCodeSecurityIntegrationsError> = [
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

  export type ListCodeSecurityScanConfigurationAssociationsRequest = {
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request to a list action. For subsequent calls, use the
     * NextToken value returned from the previous request to continue listing results after the
     * first page.
     */
    nextToken?: string;
    /**
     * The maximum number of results to return in the response. If your request would return more
     * than the maximum the response will return a nextToken value, use this value when you call the
     * action again to get the remaining results.
     */
    maxResults?: number;
    body?: CodesecurityScanConfigurationAssociationsListRequest;
  };

  export class ListCodeSecurityScanConfigurationAssociationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCodeSecurityScanConfigurationAssociationsError> = [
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

  export type ListCodeSecurityScanConfigurationsRequest = {
    /**
     * A token to use for paginating results that are returned in the response. Set the value of
     * this parameter to null for the first request. For subsequent calls, use the NextToken value
     * returned from the previous request to continue listing results after the first page.
     */
    nextToken?: string;
    /** The maximum number of results to return in a single call. */
    maxResults?: number;
  };

  export class ListCodeSecurityScanConfigurationsError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListCodeSecurityScanConfigurationsError> = [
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

  export type StartCodeSecurityScanRequest = {
    body?: CodesecurityScanStartRequest;
  };

  export class StartCodeSecurityScanError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartCodeSecurityScanError> = [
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

  export type UpdateCodeSecurityIntegrationRequest = {
    body?: CodesecurityIntegrationUpdateRequest;
  };

  export class UpdateCodeSecurityIntegrationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCodeSecurityIntegrationError> = [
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

  export type UpdateCodeSecurityScanConfigurationRequest = {
    body?: CodesecurityScanConfigurationUpdateRequest;
  };

  export class UpdateCodeSecurityScanConfigurationError extends ApiError {
    declare readonly payload:
      | Declared<"accessDeniedException", AccessDeniedException>
      | Declared<"conflictException", ConflictException>
      | Declared<"internalServerException", InternalServerException>
      | Declared<"resourceNotFoundException", ResourceNotFoundException>
      | Declared<"throttlingException", ThrottlingException>
      | Declared<"validationException", ValidationException>
      | Undeclared;

    static readonly errors: ErrorDecoders<UpdateCodeSecurityScanConfigurationError> = [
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
}
