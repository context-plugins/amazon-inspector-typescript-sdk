import type { AuthSchemes } from "../auth-schemes.js";
import { ApiError, type Declared, type Undeclared } from "../core/api-error.js";
import type { ApiPromise } from "../core/api-promise.js";
import type { RequestOptions } from "../core/api-request.js";
import type { RawClient } from "../core/raw-client.js";
import type { ErrorDecoders } from "../core/response-decoder.js";
import { uuid } from "../core/uuid.js";
import * as s from "../core/validation/index.js";
import {
  xAmzTargetDescribeAssessmentRunsSchema,
  type XAmzTargetDescribeAssessmentRuns,
} from "../models/xamz-target-describe-assessment-runs.js";
import {
  xAmzTargetListAssessmentRunsSchema,
  type XAmzTargetListAssessmentRuns,
} from "../models/xamz-target-list-assessment-runs.js";
import {
  xAmzTargetStartAssessmentRunSchema,
  type XAmzTargetStartAssessmentRun,
} from "../models/xamz-target-start-assessment-run.js";
import {
  xAmzTargetStopAssessmentRunSchema,
  type XAmzTargetStopAssessmentRun,
} from "../models/xamz-target-stop-assessment-run.js";
import { xAmzTargetSchema, type XAmzTarget } from "../models/xamz-target.js";
import type { Servers } from "../servers.js";

export class AssessmentRunApi {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;

  constructor(rawClient: RawClient, servers: Servers, auth: AuthSchemes) {
    this.#rawClient = rawClient;
    this.#servers = servers;
    this.#auth = auth;
  }

  /**
   * Delete Assessment Run
   *
   * @remarks
   * Deletes the assessment run that is specified by the ARN of the assessment run.
   *
   * @returns Success
   *
   * @throws {@link AssessmentRunApi.DeleteAssessmentRunError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  deleteAssessmentRun(
    request: AssessmentRunApi.DeleteAssessmentRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentRunApi.DeleteAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DeleteAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentRunApi.DeleteAssessmentRunError,
      },
      options,
    );
  }

  /**
   * Describe Assessment Runs
   *
   * @remarks
   * Describes the assessment runs that are specified by the ARNs of the assessment runs.
   *
   * @returns Success
   *
   * @throws {@link AssessmentRunApi.DescribeAssessmentRunsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  describeAssessmentRuns(
    request: AssessmentRunApi.DescribeAssessmentRunsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentRunApi.DescribeAssessmentRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#DescribeAssessmentRuns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetDescribeAssessmentRunsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentRunApi.DescribeAssessmentRunsError,
      },
      options,
    );
  }

  /**
   * List Assessment Runs
   *
   * @remarks
   * Lists the assessment runs that correspond to the assessment templates that are specified by the
   * ARNs of the assessment templates.
   *
   * @returns Success
   *
   * @throws {@link AssessmentRunApi.ListAssessmentRunsError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  listAssessmentRuns(
    request: AssessmentRunApi.ListAssessmentRunsRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentRunApi.ListAssessmentRunsError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#ListAssessmentRuns"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetListAssessmentRunsSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentRunApi.ListAssessmentRunsError,
      },
      options,
    );
  }

  /**
   * Start Assessment Run
   *
   * @remarks
   * Starts the assessment run specified by the ARN of the assessment template. For this API to
   * function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS
   * account.
   *
   * @returns Success
   *
   * @throws {@link AssessmentRunApi.StartAssessmentRunError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  startAssessmentRun(
    request: AssessmentRunApi.StartAssessmentRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentRunApi.StartAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#StartAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStartAssessmentRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentRunApi.StartAssessmentRunError,
      },
      options,
    );
  }

  /**
   * Stop Assessment Run
   *
   * @remarks
   * Stops the assessment run that is specified by the ARN of the assessment run.
   *
   * @returns Success
   *
   * @throws {@link AssessmentRunApi.StopAssessmentRunError} when the API answers with an error
   * status — narrow on `err.payload.kind`
   *
   * @throws {@link AmazonInspectorError} when no usable response was produced: a connection
   * failure, a timeout, a body that would not decode, a value that would not encode, or a
   * credential that could not be obtained
   */
  stopAssessmentRun(
    request: AssessmentRunApi.StopAssessmentRunRequestParams,
    options?: RequestOptions,
  ): ApiPromise<undefined, AssessmentRunApi.StopAssessmentRunError> {
    return this.#rawClient.execute(
      {
        method: "POST",
        urlTemplate: this.#servers.defaultInspector2AssessmentRunApi("/#StopAssessmentRun"),
        auth: this.#auth.sigv4,
        pathParams: [],
        query: [],
        headers: [
          { name: "X-Amz-Target", value: request.xAmzTarget, schema: xAmzTargetStopAssessmentRunSchema },
          { name: "Idempotency-Key", value: uuid(), schema: s.string() },
        ],
        body: { kind: "empty" },
      },
      {
        success: { kind: "empty" },
        errorFactory: AssessmentRunApi.StopAssessmentRunError,
      },
      options,
    );
  }
}

export namespace AssessmentRunApi {
  export type DeleteAssessmentRunRequestParams = {
    xAmzTarget: XAmzTarget;
  };

  export class DeleteAssessmentRunError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<DeleteAssessmentRunError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type DescribeAssessmentRunsRequestParams = {
    xAmzTarget: XAmzTargetDescribeAssessmentRuns;
  };

  export class DescribeAssessmentRunsError extends ApiError {
    declare readonly payload: Declared<"error500", undefined> | Declared<"error400", undefined> | Undeclared;

    static readonly errors: ErrorDecoders<DescribeAssessmentRunsError> = [
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type ListAssessmentRunsRequestParams = {
    xAmzTarget: XAmzTargetListAssessmentRuns;
  };

  export class ListAssessmentRunsError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<ListAssessmentRunsError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
    ];
  }

  export type StartAssessmentRunRequestParams = {
    xAmzTarget: XAmzTargetStartAssessmentRun;
  };

  export class StartAssessmentRunError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error400", undefined>
      | Declared<"error500", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StartAssessmentRunError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }

  export type StopAssessmentRunRequestParams = {
    xAmzTarget: XAmzTargetStopAssessmentRun;
  };

  export class StopAssessmentRunError extends ApiError {
    declare readonly payload:
      | Declared<"error403", undefined>
      | Declared<"error500", undefined>
      | Declared<"error400", undefined>
      | Declared<"error503", undefined>
      | Undeclared;

    static readonly errors: ErrorDecoders<StopAssessmentRunError> = [
      { on: 403, kind: "error403", decode: { kind: "empty" } },
      { on: 500, kind: "error500", decode: { kind: "empty" } },
      { on: 400, kind: "error400", decode: { kind: "empty" } },
      { on: 503, kind: "error503", decode: { kind: "empty" } },
    ];
  }
}
