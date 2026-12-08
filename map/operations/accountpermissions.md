<!-- Generated file — do not edit; regenerated with the SDK. -->

# Accountpermissions — operations

Accessor: `client.accountpermissions` · Source: `src/resources/accountpermissions.ts` · 1 operation · Request and error types: namespace `Accountpermissions`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### listAccountPermissions

- **Signature**: `listAccountPermissions(request?: Accountpermissions.ListAccountPermissionsRequest, options?: RequestOptions): ApiPromise<ListAccountPermissionsResponse, Accountpermissions.ListAccountPermissionsError>`
- **Wire**: `POST /accountpermissions/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListAccountPermissionsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Accountpermissions.ListAccountPermissionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Accountpermissions.ListAccountPermissionsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `AccountpermissionsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `AccountpermissionsListRequest` | `accountpermissionsListRequestSchema` | `src/models/accountpermissions-list-request.ts` |
| `ListAccountPermissionsResponse` | `listAccountPermissionsResponseSchema` | `src/models/list-account-permissions-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

