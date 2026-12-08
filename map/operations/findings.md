<!-- Generated file — do not edit; regenerated with the SDK. -->

# Findings — operations

Accessor: `client.findings` · Source: `src/resources/findings.ts` · 6 operations · Request and error types: namespace `Findings`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetFindingDetails

- **Signature**: `batchGetFindingDetails(request?: Findings.BatchGetFindingDetailsRequest, options?: RequestOptions): ApiPromise<BatchGetFindingDetailsResponse, Findings.BatchGetFindingDetailsError>`
- **Wire**: `POST /findings/details/batch/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetFindingDetailsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.BatchGetFindingDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.BatchGetFindingDetailsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsDetailsBatchGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsDetailsBatchGetRequest` | `findingsDetailsBatchGetRequestSchema` | `src/models/findings-details-batch-get-request.ts` |
| `BatchGetFindingDetailsResponse` | `batchGetFindingDetailsResponseSchema` | `src/models/batch-get-finding-details-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### describeFindings

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeFindings(request: Findings.DescribeFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Findings.DescribeFindingsError>`
- **Wire**: `POST /#DescribeFindings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.DescribeFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.DescribeFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInspector2FindingsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInspector2FindingsApi` | `xAmzTargetInspector2FindingsApiSchema` | `src/models/xamz-target-inspector2-findings-api.ts` |

### getFindingsReportStatus

- **Signature**: `getFindingsReportStatus(request?: Findings.GetFindingsReportStatusRequest, options?: RequestOptions): ApiPromise<GetFindingsReportStatusResponse, Findings.GetFindingsReportStatusError>`
- **Wire**: `POST /reporting/status/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsReportStatusResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.GetFindingsReportStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.GetFindingsReportStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReportingStatusGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportingStatusGetRequest` | `reportingStatusGetRequestSchema` | `src/models/reporting-status-get-request.ts` |
| `GetFindingsReportStatusResponse` | `getFindingsReportStatusResponseSchema` | `src/models/get-findings-report-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFindingAggregations

- **Signature**: `listFindingAggregations(request?: Findings.ListFindingAggregationsRequest, options?: RequestOptions): ApiPromise<ListFindingAggregationsResponse, Findings.ListFindingAggregationsError>`
- **Wire**: `POST /findings/aggregation/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingAggregationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.ListFindingAggregationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ListFindingAggregationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsAggregationListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsAggregationListRequest` | `findingsAggregationListRequestSchema` | `src/models/findings-aggregation-list-request.ts` |
| `ListFindingAggregationsResponse` | `listFindingAggregationsResponseSchema` | `src/models/list-finding-aggregations-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFindings

- **Signature**: `listFindings(request?: Findings.ListFindingsRequestParams, options?: RequestOptions): ApiPromise<ListFindingsResponse, Findings.ListFindingsError>`
- **Wire**: `POST /findings/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFindingsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.ListFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ListFindingsRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FindingsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FindingsListRequest` | `findingsListRequestSchema` | `src/models/findings-list-request.ts` |
| `ListFindingsResponse` | `listFindingsResponseSchema` | `src/models/list-findings-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFindingsInspector2FindingsApi

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listFindingsInspector2FindingsApi(request: Findings.ListFindingsInspector2FindingsApiRequest, options?: RequestOptions): ApiPromise<undefined, Findings.ListFindingsInspector2FindingsApiError>`
- **Wire**: `POST /#ListFindings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Findings.ListFindingsInspector2FindingsApiError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Findings.ListFindingsInspector2FindingsApiRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListFindings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListFindings` | `xAmzTargetListFindingsSchema` | `src/models/xamz-target-list-findings.ts` |

