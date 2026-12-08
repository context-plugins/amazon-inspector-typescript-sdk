<!-- Generated file — do not edit; regenerated with the SDK. -->

# Reporting — operations

Accessor: `client.reporting` · Source: `src/resources/reporting.ts` · 3 operations · Request and error types: namespace `Reporting`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelFindingsReport

- **Signature**: `cancelFindingsReport(request?: Reporting.CancelFindingsReportRequest, options?: RequestOptions): ApiPromise<CancelFindingsReportResponse, Reporting.CancelFindingsReportError>`
- **Wire**: `POST /reporting/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelFindingsReportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Reporting.CancelFindingsReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reporting.CancelFindingsReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReportingCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportingCancelRequest` | `reportingCancelRequestSchema` | `src/models/reporting-cancel-request.ts` |
| `CancelFindingsReportResponse` | `cancelFindingsReportResponseSchema` | `src/models/cancel-findings-report-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createFindingsReport

- **Signature**: `createFindingsReport(request?: Reporting.CreateFindingsReportRequest, options?: RequestOptions): ApiPromise<CreateFindingsReportResponse, Reporting.CreateFindingsReportError>`
- **Wire**: `POST /reporting/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFindingsReportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Reporting.CreateFindingsReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reporting.CreateFindingsReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ReportingCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ReportingCreateRequest` | `reportingCreateRequestSchema` | `src/models/reporting-create-request.ts` |
| `CreateFindingsReportResponse` | `createFindingsReportResponseSchema` | `src/models/create-findings-report-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getFindingsReportStatus2

- **Signature**: `getFindingsReportStatus2(request?: Reporting.GetFindingsReportStatus2Request, options?: RequestOptions): ApiPromise<GetFindingsReportStatusResponse, Reporting.GetFindingsReportStatus2Error>`
- **Wire**: `POST /reporting/status/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetFindingsReportStatusResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Reporting.GetFindingsReportStatus2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Reporting.GetFindingsReportStatus2Request` (1):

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

