<!-- Generated file — do not edit; regenerated with the SDK. -->

# Filters — operations

Accessor: `client.filters` · Source: `src/resources/filters.ts` · 4 operations · Request and error types: namespace `Filters`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createFilter

- **Signature**: `createFilter(request?: Filters.CreateFilterRequest, options?: RequestOptions): ApiPromise<CreateFilterResponse, Filters.CreateFilterError>`
- **Wire**: `POST /filters/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateFilterResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Filters.CreateFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"badRequestException"` [400] `BadRequestException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.CreateFilterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FiltersCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersCreateRequest` | `filtersCreateRequestSchema` | `src/models/filters-create-request.ts` |
| `CreateFilterResponse` | `createFilterResponseSchema` | `src/models/create-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `BadRequestException` | `badRequestExceptionSchema` | `src/models/bad-request-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### deleteFilter

- **Signature**: `deleteFilter(request?: Filters.DeleteFilterRequest, options?: RequestOptions): ApiPromise<DeleteFilterResponse, Filters.DeleteFilterError>`
- **Wire**: `POST /filters/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteFilterResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Filters.DeleteFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.DeleteFilterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FiltersDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersDeleteRequest` | `filtersDeleteRequestSchema` | `src/models/filters-delete-request.ts` |
| `DeleteFilterResponse` | `deleteFilterResponseSchema` | `src/models/delete-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listFilters

- **Signature**: `listFilters(request?: Filters.ListFiltersRequest, options?: RequestOptions): ApiPromise<ListFiltersResponse, Filters.ListFiltersError>`
- **Wire**: `POST /filters/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListFiltersResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Filters.ListFiltersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.ListFiltersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FiltersListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersListRequest` | `filtersListRequestSchema` | `src/models/filters-list-request.ts` |
| `ListFiltersResponse` | `listFiltersResponseSchema` | `src/models/list-filters-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateFilter

- **Signature**: `updateFilter(request?: Filters.UpdateFilterRequest, options?: RequestOptions): ApiPromise<UpdateFilterResponse, Filters.UpdateFilterError>`
- **Wire**: `POST /filters/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateFilterResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Filters.UpdateFilterError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Filters.UpdateFilterRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FiltersUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FiltersUpdateRequest` | `filtersUpdateRequestSchema` | `src/models/filters-update-request.ts` |
| `UpdateFilterResponse` | `updateFilterResponseSchema` | `src/models/update-filter-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

