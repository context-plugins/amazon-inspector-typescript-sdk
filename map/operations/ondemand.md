<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ondemand — operations

Accessor: `client.ondemand` · Source: `src/resources/ondemand.ts` · 3 operations · Request and error types: namespace `Ondemand`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getOnDemandScanStatus

- **Signature**: `getOnDemandScanStatus(request?: Ondemand.GetOnDemandScanStatusRequest, options?: RequestOptions): ApiPromise<GetOnDemandScanStatusResponse, Ondemand.GetOnDemandScanStatusError>`
- **Wire**: `POST /ondemand/scan/status`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetOnDemandScanStatusResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ondemand.GetOnDemandScanStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ondemand.GetOnDemandScanStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OndemandScanStatusRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OndemandScanStatusRequest` | `ondemandScanStatusRequestSchema` | `src/models/ondemand-scan-status-request.ts` |
| `GetOnDemandScanStatusResponse` | `getOnDemandScanStatusResponseSchema` | `src/models/get-on-demand-scan-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listOnDemandScans

- **Signature**: `listOnDemandScans(request?: Ondemand.ListOnDemandScansRequest, options?: RequestOptions): ApiPromise<ListOnDemandScansResponse, Ondemand.ListOnDemandScansError>`
- **Wire**: `POST /ondemand/scans`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListOnDemandScansResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ondemand.ListOnDemandScansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ondemand.ListOnDemandScansRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OndemandScansRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OndemandScansRequest` | `ondemandScansRequestSchema` | `src/models/ondemand-scans-request.ts` |
| `ListOnDemandScansResponse` | `listOnDemandScansResponseSchema` | `src/models/list-on-demand-scans-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startOnDemandScan

- **Signature**: `startOnDemandScan(request?: Ondemand.StartOnDemandScanRequest, options?: RequestOptions): ApiPromise<StartOnDemandScanResponse, Ondemand.StartOnDemandScanError>`
- **Wire**: `POST /ondemand/scan`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartOnDemandScanResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ondemand.StartOnDemandScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ondemand.StartOnDemandScanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `OndemandScanRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `OndemandScanRequest` | `ondemandScanRequestSchema` | `src/models/ondemand-scan-request.ts` |
| `StartOnDemandScanResponse` | `startOnDemandScanResponseSchema` | `src/models/start-on-demand-scan-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

