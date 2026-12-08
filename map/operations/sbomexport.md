<!-- Generated file — do not edit; regenerated with the SDK. -->

# Sbomexport — operations

Accessor: `client.sbomexport` · Source: `src/resources/sbomexport.ts` · 3 operations · Request and error types: namespace `Sbomexport`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### cancelSbomExport

- **Signature**: `cancelSbomExport(request?: Sbomexport.CancelSbomExportRequest, options?: RequestOptions): ApiPromise<CancelSbomExportResponse, Sbomexport.CancelSbomExportError>`
- **Wire**: `POST /sbomexport/cancel`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CancelSbomExportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Sbomexport.CancelSbomExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sbomexport.CancelSbomExportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SbomexportCancelRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SbomexportCancelRequest` | `sbomexportCancelRequestSchema` | `src/models/sbomexport-cancel-request.ts` |
| `CancelSbomExportResponse` | `cancelSbomExportResponseSchema` | `src/models/cancel-sbom-export-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createSbomExport

- **Signature**: `createSbomExport(request?: Sbomexport.CreateSbomExportRequest, options?: RequestOptions): ApiPromise<CreateSbomExportResponse, Sbomexport.CreateSbomExportError>`
- **Wire**: `POST /sbomexport/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateSbomExportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Sbomexport.CreateSbomExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sbomexport.CreateSbomExportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SbomexportCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SbomexportCreateRequest` | `sbomexportCreateRequestSchema` | `src/models/sbomexport-create-request.ts` |
| `CreateSbomExportResponse` | `createSbomExportResponseSchema` | `src/models/create-sbom-export-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getSbomExport

- **Signature**: `getSbomExport(request?: Sbomexport.GetSbomExportRequest, options?: RequestOptions): ApiPromise<GetSbomExportResponse, Sbomexport.GetSbomExportError>`
- **Wire**: `POST /sbomexport/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetSbomExportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Sbomexport.GetSbomExportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Sbomexport.GetSbomExportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `SbomexportGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `SbomexportGetRequest` | `sbomexportGetRequestSchema` | `src/models/sbomexport-get-request.ts` |
| `GetSbomExportResponse` | `getSbomExportResponseSchema` | `src/models/get-sbom-export-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

