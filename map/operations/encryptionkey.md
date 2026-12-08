<!-- Generated file — do not edit; regenerated with the SDK. -->

# Encryptionkey — operations

Accessor: `client.encryptionkey` · Source: `src/resources/encryptionkey.ts` · 3 operations · Request and error types: namespace `Encryptionkey`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEncryptionKey

- **Signature**: `getEncryptionKey(request: Encryptionkey.GetEncryptionKeyRequest, options?: RequestOptions): ApiPromise<GetEncryptionKeyResponse, Encryptionkey.GetEncryptionKeyError>`
- **Wire**: `GET /encryptionkey/get`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **Returns**: `GetEncryptionKeyResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Encryptionkey.GetEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Encryptionkey.GetEncryptionKeyRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `scanType` | `query` | `string` | yes |
| `resourceType` | `query` | `string` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEncryptionKeyResponse` | `getEncryptionKeyResponseSchema` | `src/models/get-encryption-key-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### resetEncryptionKey

- **Signature**: `resetEncryptionKey(request?: Encryptionkey.ResetEncryptionKeyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Encryptionkey.ResetEncryptionKeyError>`
- **Wire**: `PUT /encryptionkey/reset`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Encryptionkey.ResetEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Encryptionkey.ResetEncryptionKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EncryptionkeyResetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EncryptionkeyResetRequest` | `encryptionkeyResetRequestSchema` | `src/models/encryptionkey-reset-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateEncryptionKey

- **Signature**: `updateEncryptionKey(request?: Encryptionkey.UpdateEncryptionKeyRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Encryptionkey.UpdateEncryptionKeyError>`
- **Wire**: `PUT /encryptionkey/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Encryptionkey.UpdateEncryptionKeyError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Encryptionkey.UpdateEncryptionKeyRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `EncryptionkeyUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `EncryptionkeyUpdateRequest` | `encryptionkeyUpdateRequestSchema` | `src/models/encryptionkey-update-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

