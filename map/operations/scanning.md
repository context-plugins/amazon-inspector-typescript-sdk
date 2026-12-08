<!-- Generated file — do not edit; regenerated with the SDK. -->

# Scanning — operations

Accessor: `client.scanning` · Source: `src/resources/scanning.ts` · 2 operations · Request and error types: namespace `Scanning`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disable2

- **Signature**: `disable2(request?: Scanning.Disable2Request, options?: RequestOptions): ApiPromise<DisableResponse, Scanning.Disable2Error>`
- **Wire**: `POST /disable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisableResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Scanning.Disable2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scanning.Disable2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DisableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DisableRequest` | `disableRequestSchema` | `src/models/disable-request.ts` |
| `DisableResponse` | `disableResponseSchema` | `src/models/disable-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### enable2

- **Signature**: `enable2(request?: Scanning.Enable2Request, options?: RequestOptions): ApiPromise<EnableResponse, Scanning.Enable2Error>`
- **Wire**: `POST /enable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnableResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Scanning.Enable2Error` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Scanning.Enable2Request` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EnableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EnableRequest` | `enableRequestSchema` | `src/models/enable-request.ts` |
| `EnableResponse` | `enableResponseSchema` | `src/models/enable-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

