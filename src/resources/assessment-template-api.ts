import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDeleteAssessmentTemplateSchema,
  type XAmzTargetDeleteAssessmentTemplate,
} from "../models/xamz-target-delete-assessment-template.js";
import {
  xAmzTargetDescribeAssessmentTemplatesSchema,
  type XAmzTargetDescribeAssessmentTemplates,
} from "../models/xamz-target-describe-assessment-templates.js";
import {
  xAmzTargetInspector2AssessmentTemplateApiSchema,
  type XAmzTargetInspector2AssessmentTemplateApi,
} from "../models/xamz-target-inspector2-assessment-template-api.js";
import {
  xAmzTargetListAssessmentTemplatesSchema,
  type XAmzTargetListAssessmentTemplates,
} from "../models/xamz-target-list-assessment-templates.js";
import type { Servers } from "../servers.js";

export class AssessmentTemplateApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Create Assessment Template
   *
   * @remarks
   * Creates an assessment template for the assessment target that is specified by the ARN of the
   * assessment target. If the service-linked role isn’t already registered, this action also
   * creates and registers a service-linked role to grant Amazon Inspector access to AWS Services
   * needed to perform security assessments.
   *
   * @returns Success
   *
   * @throws {@link AssessmentTemplateApi.CreateAssessmentTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  createAssessmentTemplate(
    request: AssessmentTemplateApi.CreateAssessmentTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentTemplateApi.CreateAssessmentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#CreateAssessmentTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetInspector2AssessmentTemplateApiSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentTemplateApi.CreateAssessmentTemplateError,
      },
      options,
    );
  }

  /**
   * Delete Assessment Template
   *
   * @remarks
   * Deletes the assessment template that is specified by the ARN of the assessment template.
   *
   * @returns Success
   *
   * @throws {@link AssessmentTemplateApi.DeleteAssessmentTemplateError} when the API answers with
   * an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessmentTemplate(
    request: AssessmentTemplateApi.DeleteAssessmentTemplateRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentTemplateApi.DeleteAssessmentTemplateError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DeleteAssessmentTemplate"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDeleteAssessmentTemplateSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentTemplateApi.DeleteAssessmentTemplateError,
      },
      options,
    );
  }

  /**
   * Describe Assessment Templates
   *
   * @remarks
   * Describes the assessment templates that are specified by the ARNs of the assessment templates.
   *
   * @returns Success
   *
   * @throws {@link AssessmentTemplateApi.DescribeAssessmentTemplatesError} when the API answers
   * with an error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssessmentTemplates(
    request: AssessmentTemplateApi.DescribeAssessmentTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentTemplateApi.DescribeAssessmentTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeAssessmentTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetDescribeAssessmentTemplatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentTemplateApi.DescribeAssessmentTemplatesError,
      },
      options,
    );
  }

  /**
   * List Assessment Templates
   *
   * @remarks
   * Lists the assessment templates that correspond to the assessment targets that are specified by
   * the ARNs of the assessment targets.
   *
   * @returns Success
   *
   * @throws {@link AssessmentTemplateApi.ListAssessmentTemplatesError} when the API answers with an
   * error status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentTemplates(
    request: AssessmentTemplateApi.ListAssessmentTemplatesRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentTemplateApi.ListAssessmentTemplatesError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListAssessmentTemplates"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          {
            name: "X-Amz-Target",
            value: request.xAmzTarget,
            schema: xAmzTargetListAssessmentTemplatesSchema,
          },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentTemplateApi.ListAssessmentTemplatesError,
      },
      options,
    );
  }
}

export namespace AssessmentTemplateApi {
  export type CreateAssessmentTemplateRequestParams = {
    xAmzTarget: XAmzTargetInspector2AssessmentTemplateApi;
  };

  export class CreateAssessmentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<CreateAssessmentTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type DeleteAssessmentTemplateRequestParams = {
    xAmzTarget: XAmzTargetDeleteAssessmentTemplate;
  };

  export class DeleteAssessmentTemplateError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentTemplateError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAssessmentTemplatesRequestParams = {
    xAmzTarget: XAmzTargetDescribeAssessmentTemplates;
  };

  export class DescribeAssessmentTemplatesError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssessmentTemplatesError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAssessmentTemplatesRequestParams = {
    xAmzTarget: XAmzTargetListAssessmentTemplates;
  };

  export class ListAssessmentTemplatesError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentTemplatesError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }
}
