<!-- Generated file — do not edit; regenerated with the SDK. -->

# Enable — operations

Accessor: `client.enable` · Source: `src/resources/enable.ts` · 1 operation · Request and error types: namespace `Enable`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### enable

- **Signature**: `enable(request?: Enable.EnableRequestParams, options?: RequestOptions): ApiPromise<EnableResponse, Enable.EnableError>`
- **Wire**: `POST /enable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnableResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Enable.EnableError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Enable.EnableRequestParams` (1):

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

