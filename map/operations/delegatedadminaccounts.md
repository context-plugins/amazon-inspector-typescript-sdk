<!-- Generated file — do not edit; regenerated with the SDK. -->

# Delegatedadminaccounts — operations

Accessor: `client.delegatedadminaccounts` · Source: `src/resources/delegatedadminaccounts.ts` · 4 operations · Request and error types: namespace `Delegatedadminaccounts`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### disableDelegatedAdminAccount

- **Signature**: `disableDelegatedAdminAccount(request?: Delegatedadminaccounts.DisableDelegatedAdminAccountRequest, options?: RequestOptions): ApiPromise<DisableDelegatedAdminAccountResponse, Delegatedadminaccounts.DisableDelegatedAdminAccountError>`
- **Wire**: `POST /delegatedadminaccounts/disable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisableDelegatedAdminAccountResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Delegatedadminaccounts.DisableDelegatedAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegatedadminaccounts.DisableDelegatedAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DelegatedadminaccountsDisableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DelegatedadminaccountsDisableRequest` | `delegatedadminaccountsDisableRequestSchema` | `src/models/delegatedadminaccounts-disable-request.ts` |
| `DisableDelegatedAdminAccountResponse` | `disableDelegatedAdminAccountResponseSchema` | `src/models/disable-delegated-admin-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### enableDelegatedAdminAccount

- **Signature**: `enableDelegatedAdminAccount(request?: Delegatedadminaccounts.EnableDelegatedAdminAccountRequest, options?: RequestOptions): ApiPromise<EnableDelegatedAdminAccountResponse, Delegatedadminaccounts.EnableDelegatedAdminAccountError>`
- **Wire**: `POST /delegatedadminaccounts/enable`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `EnableDelegatedAdminAccountResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Delegatedadminaccounts.EnableDelegatedAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegatedadminaccounts.EnableDelegatedAdminAccountRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DelegatedadminaccountsEnableRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DelegatedadminaccountsEnableRequest` | `delegatedadminaccountsEnableRequestSchema` | `src/models/delegatedadminaccounts-enable-request.ts` |
| `EnableDelegatedAdminAccountResponse` | `enableDelegatedAdminAccountResponseSchema` | `src/models/enable-delegated-admin-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getDelegatedAdminAccount

- **Signature**: `getDelegatedAdminAccount(options?: RequestOptions): ApiPromise<GetDelegatedAdminAccountResponse, Delegatedadminaccounts.GetDelegatedAdminAccountError>`
- **Wire**: `POST /delegatedadminaccounts/get`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetDelegatedAdminAccountResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Delegatedadminaccounts.GetDelegatedAdminAccountError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetDelegatedAdminAccountResponse` | `getDelegatedAdminAccountResponseSchema` | `src/models/get-delegated-admin-account-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listDelegatedAdminAccounts

- **Signature**: `listDelegatedAdminAccounts(request?: Delegatedadminaccounts.ListDelegatedAdminAccountsRequest, options?: RequestOptions): ApiPromise<ListDelegatedAdminAccountsResponse, Delegatedadminaccounts.ListDelegatedAdminAccountsError>`
- **Wire**: `POST /delegatedadminaccounts/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListDelegatedAdminAccountsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Delegatedadminaccounts.ListDelegatedAdminAccountsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Delegatedadminaccounts.ListDelegatedAdminAccountsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DelegatedadminaccountsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DelegatedadminaccountsListRequest` | `delegatedadminaccountsListRequestSchema` | `src/models/delegatedadminaccounts-list-request.ts` |
| `ListDelegatedAdminAccountsResponse` | `listDelegatedAdminAccountsResponseSchema` | `src/models/list-delegated-admin-accounts-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

