<!-- Generated file — do not edit; regenerated with the SDK. -->

# Cis — operations

Accessor: `client.cis` · Source: `src/resources/cis.ts` · 9 operations · Request and error types: namespace `Cis`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createCisScanConfiguration

- **Signature**: `createCisScanConfiguration(request?: Cis.CreateCisScanConfigurationRequest, options?: RequestOptions): ApiPromise<CreateCisScanConfigurationResponse, Cis.CreateCisScanConfigurationError>`
- **Wire**: `POST /cis/scan-configuration/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCisScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.CreateCisScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.CreateCisScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanConfigurationCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanConfigurationCreateRequest` | `cisScanConfigurationCreateRequestSchema` | `src/models/cis-scan-configuration-create-request.ts` |
| `CreateCisScanConfigurationResponse` | `createCisScanConfigurationResponseSchema` | `src/models/create-cis-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCisScanConfiguration

- **Signature**: `deleteCisScanConfiguration(request?: Cis.DeleteCisScanConfigurationRequest, options?: RequestOptions): ApiPromise<DeleteCisScanConfigurationResponse, Cis.DeleteCisScanConfigurationError>`
- **Wire**: `POST /cis/scan-configuration/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCisScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.DeleteCisScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.DeleteCisScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `DeleteCisScanConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `DeleteCisScanConfigurationResponse` | `deleteCisScanConfigurationResponseSchema` | `src/models/delete-cis-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCisScanReport

- **Signature**: `getCisScanReport(request?: Cis.GetCisScanReportRequest, options?: RequestOptions): ApiPromise<GetCisScanReportResponse, Cis.GetCisScanReportError>`
- **Wire**: `POST /cis/scan/report/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCisScanReportResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.GetCisScanReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.GetCisScanReportRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanReportGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanReportGetRequest` | `cisScanReportGetRequestSchema` | `src/models/cis-scan-report-get-request.ts` |
| `GetCisScanReportResponse` | `getCisScanReportResponseSchema` | `src/models/get-cis-scan-report-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCisScanResultDetails

- **Signature**: `getCisScanResultDetails(request?: Cis.GetCisScanResultDetailsRequest, options?: RequestOptions): ApiPromise<GetCisScanResultDetailsResponse, Cis.GetCisScanResultDetailsError>`
- **Wire**: `POST /cis/scan-result/details/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCisScanResultDetailsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.GetCisScanResultDetailsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.GetCisScanResultDetailsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanResultDetailsGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanResultDetailsGetRequest` | `cisScanResultDetailsGetRequestSchema` | `src/models/cis-scan-result-details-get-request.ts` |
| `GetCisScanResultDetailsResponse` | `getCisScanResultDetailsResponseSchema` | `src/models/get-cis-scan-result-details-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCisScanConfigurations

- **Signature**: `listCisScanConfigurations(request?: Cis.ListCisScanConfigurationsRequest, options?: RequestOptions): ApiPromise<ListCisScanConfigurationsResponse, Cis.ListCisScanConfigurationsError>`
- **Wire**: `POST /cis/scan-configuration/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCisScanConfigurationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.ListCisScanConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.ListCisScanConfigurationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanConfigurationListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanConfigurationListRequest` | `cisScanConfigurationListRequestSchema` | `src/models/cis-scan-configuration-list-request.ts` |
| `ListCisScanConfigurationsResponse` | `listCisScanConfigurationsResponseSchema` | `src/models/list-cis-scan-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCisScanResultsAggregatedByChecks

- **Signature**: `listCisScanResultsAggregatedByChecks(request?: Cis.ListCisScanResultsAggregatedByChecksRequest, options?: RequestOptions): ApiPromise<ListCisScanResultsAggregatedByChecksResponse, Cis.ListCisScanResultsAggregatedByChecksError>`
- **Wire**: `POST /cis/scan-result/check/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCisScanResultsAggregatedByChecksResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.ListCisScanResultsAggregatedByChecksError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.ListCisScanResultsAggregatedByChecksRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanResultCheckListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanResultCheckListRequest` | `cisScanResultCheckListRequestSchema` | `src/models/cis-scan-result-check-list-request.ts` |
| `ListCisScanResultsAggregatedByChecksResponse` | `listCisScanResultsAggregatedByChecksResponseSchema` | `src/models/list-cis-scan-results-aggregated-by-checks-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCisScanResultsAggregatedByTargetResource

- **Signature**: `listCisScanResultsAggregatedByTargetResource(request?: Cis.ListCisScanResultsAggregatedByTargetResourceRequest, options?: RequestOptions): ApiPromise<ListCisScanResultsAggregatedByTargetResourceResponse, Cis.ListCisScanResultsAggregatedByTargetResourceError>`
- **Wire**: `POST /cis/scan-result/resource/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCisScanResultsAggregatedByTargetResourceResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.ListCisScanResultsAggregatedByTargetResourceError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.ListCisScanResultsAggregatedByTargetResourceRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanResultResourceListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanResultResourceListRequest` | `cisScanResultResourceListRequestSchema` | `src/models/cis-scan-result-resource-list-request.ts` |
| `ListCisScanResultsAggregatedByTargetResourceResponse` | `listCisScanResultsAggregatedByTargetResourceResponseSchema` | `src/models/list-cis-scan-results-aggregated-by-target-resource-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCisScans

- **Signature**: `listCisScans(request?: Cis.ListCisScansRequest, options?: RequestOptions): ApiPromise<ListCisScansResponse, Cis.ListCisScansError>`
- **Wire**: `POST /cis/scan/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCisScansResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.ListCisScansError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.ListCisScansRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanListRequest` | `cisScanListRequestSchema` | `src/models/cis-scan-list-request.ts` |
| `ListCisScansResponse` | `listCisScansResponseSchema` | `src/models/list-cis-scans-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCisScanConfiguration

- **Signature**: `updateCisScanConfiguration(request?: Cis.UpdateCisScanConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateCisScanConfigurationResponse, Cis.UpdateCisScanConfigurationError>`
- **Wire**: `POST /cis/scan-configuration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCisScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Cis.UpdateCisScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Cis.UpdateCisScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CisScanConfigurationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CisScanConfigurationUpdateRequest` | `cisScanConfigurationUpdateRequestSchema` | `src/models/cis-scan-configuration-update-request.ts` |
| `UpdateCisScanConfigurationResponse` | `updateCisScanConfigurationResponseSchema` | `src/models/update-cis-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

