<!-- Generated file — do not edit; regenerated with the SDK. -->

# Configuration — operations

Accessor: `client.configuration` · Source: `src/resources/configuration.ts` · 2 operations · Request and error types: namespace `Configuration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getConfiguration

- **Signature**: `getConfiguration(request?: Configuration.GetConfigurationRequest, options?: RequestOptions): ApiPromise<GetConfigurationResponse, Configuration.GetConfigurationError>`
- **Wire**: `POST /configuration/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Configuration.GetConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuration.GetConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigurationGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationGetRequest` | `configurationGetRequestSchema` | `src/models/configuration-get-request.ts` |
| `GetConfigurationResponse` | `getConfigurationResponseSchema` | `src/models/get-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConfiguration

- **Signature**: `updateConfiguration(request?: Configuration.UpdateConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Configuration.UpdateConfigurationError>`
- **Wire**: `POST /configuration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Configuration.UpdateConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Configuration.UpdateConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConfigurationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConfigurationUpdateRequest` | `configurationUpdateRequestSchema` | `src/models/configuration-update-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

