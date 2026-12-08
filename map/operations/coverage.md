<!-- Generated file — do not edit; regenerated with the SDK. -->

# Coverage — operations

Accessor: `client.coverage` · Source: `src/resources/coverage.ts` · 2 operations · Request and error types: namespace `Coverage`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listCoverage

- **Signature**: `listCoverage(request?: Coverage.ListCoverageRequest, options?: RequestOptions): ApiPromise<ListCoverageResponse, Coverage.ListCoverageError>`
- **Wire**: `POST /coverage/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCoverageResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Coverage.ListCoverageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coverage.ListCoverageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CoverageListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoverageListRequest` | `coverageListRequestSchema` | `src/models/coverage-list-request.ts` |
| `ListCoverageResponse` | `listCoverageResponseSchema` | `src/models/list-coverage-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCoverageStatistics

- **Signature**: `listCoverageStatistics(request?: Coverage.ListCoverageStatisticsRequest, options?: RequestOptions): ApiPromise<ListCoverageStatisticsResponse, Coverage.ListCoverageStatisticsError>`
- **Wire**: `POST /coverage/statistics/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCoverageStatisticsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Coverage.ListCoverageStatisticsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Coverage.ListCoverageStatisticsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CoverageStatisticsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CoverageStatisticsListRequest` | `coverageStatisticsListRequestSchema` | `src/models/coverage-statistics-list-request.ts` |
| `ListCoverageStatisticsResponse` | `listCoverageStatisticsResponseSchema` | `src/models/list-coverage-statistics-response.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

