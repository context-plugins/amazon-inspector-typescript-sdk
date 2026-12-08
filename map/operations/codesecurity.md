<!-- Generated file — do not edit; regenerated with the SDK. -->

# Codesecurity — operations

Accessor: `client.codesecurity` · Source: `src/resources/codesecurity.ts` · 15 operations · Request and error types: namespace `Codesecurity`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchAssociateCodeSecurityScanConfiguration

- **Signature**: `batchAssociateCodeSecurityScanConfiguration(request?: Codesecurity.BatchAssociateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<BatchAssociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchAssociateCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/batch/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchAssociateCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.BatchAssociateCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.BatchAssociateCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationBatchAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationBatchAssociateRequest` | `codesecurityScanConfigurationBatchAssociateRequestSchema` | `src/models/codesecurity-scan-configuration-batch-associate-request.ts` |
| `BatchAssociateCodeSecurityScanConfigurationResponse` | `batchAssociateCodeSecurityScanConfigurationResponseSchema` | `src/models/batch-associate-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchDisassociateCodeSecurityScanConfiguration

- **Signature**: `batchDisassociateCodeSecurityScanConfiguration(request?: Codesecurity.BatchDisassociateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<BatchDisassociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/batch/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchDisassociateCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.BatchDisassociateCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationBatchDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationBatchDisassociateRequest` | `codesecurityScanConfigurationBatchDisassociateRequestSchema` | `src/models/codesecurity-scan-configuration-batch-disassociate-request.ts` |
| `BatchDisassociateCodeSecurityScanConfigurationResponse` | `batchDisassociateCodeSecurityScanConfigurationResponseSchema` | `src/models/batch-disassociate-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createCodeSecurityIntegration

- **Signature**: `createCodeSecurityIntegration(request?: Codesecurity.CreateCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise<CreateCodeSecurityIntegrationResponse, Codesecurity.CreateCodeSecurityIntegrationError>`
- **Wire**: `POST /codesecurity/integration/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCodeSecurityIntegrationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.CreateCodeSecurityIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.CreateCodeSecurityIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityIntegrationCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityIntegrationCreateRequest` | `codesecurityIntegrationCreateRequestSchema` | `src/models/codesecurity-integration-create-request.ts` |
| `CreateCodeSecurityIntegrationResponse` | `createCodeSecurityIntegrationResponseSchema` | `src/models/create-code-security-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### createCodeSecurityScanConfiguration

- **Signature**: `createCodeSecurityScanConfiguration(request?: Codesecurity.CreateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<CreateCodeSecurityScanConfigurationResponse, Codesecurity.CreateCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.CreateCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.CreateCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationCreateRequest` | `codesecurityScanConfigurationCreateRequestSchema` | `src/models/codesecurity-scan-configuration-create-request.ts` |
| `CreateCodeSecurityScanConfigurationResponse` | `createCodeSecurityScanConfigurationResponseSchema` | `src/models/create-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCodeSecurityIntegration

- **Signature**: `deleteCodeSecurityIntegration(request?: Codesecurity.DeleteCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise<DeleteCodeSecurityIntegrationResponse, Codesecurity.DeleteCodeSecurityIntegrationError>`
- **Wire**: `POST /codesecurity/integration/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCodeSecurityIntegrationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.DeleteCodeSecurityIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.DeleteCodeSecurityIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityIntegrationDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityIntegrationDeleteRequest` | `codesecurityIntegrationDeleteRequestSchema` | `src/models/codesecurity-integration-delete-request.ts` |
| `DeleteCodeSecurityIntegrationResponse` | `deleteCodeSecurityIntegrationResponseSchema` | `src/models/delete-code-security-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteCodeSecurityScanConfiguration

- **Signature**: `deleteCodeSecurityScanConfiguration(request?: Codesecurity.DeleteCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<DeleteCodeSecurityScanConfigurationResponse, Codesecurity.DeleteCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DeleteCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.DeleteCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.DeleteCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationDeleteRequest` | `codesecurityScanConfigurationDeleteRequestSchema` | `src/models/codesecurity-scan-configuration-delete-request.ts` |
| `DeleteCodeSecurityScanConfigurationResponse` | `deleteCodeSecurityScanConfigurationResponseSchema` | `src/models/delete-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCodeSecurityIntegration

- **Signature**: `getCodeSecurityIntegration(request?: Codesecurity.GetCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise<GetCodeSecurityIntegrationResponse, Codesecurity.GetCodeSecurityIntegrationError>`
- **Wire**: `POST /codesecurity/integration/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCodeSecurityIntegrationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.GetCodeSecurityIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.GetCodeSecurityIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityIntegrationGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityIntegrationGetRequest` | `codesecurityIntegrationGetRequestSchema` | `src/models/codesecurity-integration-get-request.ts` |
| `GetCodeSecurityIntegrationResponse` | `getCodeSecurityIntegrationResponseSchema` | `src/models/get-code-security-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCodeSecurityScan

- **Signature**: `getCodeSecurityScan(request?: Codesecurity.GetCodeSecurityScanRequest, options?: RequestOptions): ApiPromise<GetCodeSecurityScanResponse, Codesecurity.GetCodeSecurityScanError>`
- **Wire**: `POST /codesecurity/scan/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCodeSecurityScanResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.GetCodeSecurityScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.GetCodeSecurityScanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanGetRequest` | `codesecurityScanGetRequestSchema` | `src/models/codesecurity-scan-get-request.ts` |
| `GetCodeSecurityScanResponse` | `getCodeSecurityScanResponseSchema` | `src/models/get-code-security-scan-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getCodeSecurityScanConfiguration

- **Signature**: `getCodeSecurityScanConfiguration(request?: Codesecurity.GetCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<GetCodeSecurityScanConfigurationResponse, Codesecurity.GetCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.GetCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.GetCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationGetRequest` | `codesecurityScanConfigurationGetRequestSchema` | `src/models/codesecurity-scan-configuration-get-request.ts` |
| `GetCodeSecurityScanConfigurationResponse` | `getCodeSecurityScanConfigurationResponseSchema` | `src/models/get-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCodeSecurityIntegrations

- **Signature**: `listCodeSecurityIntegrations(request?: Codesecurity.ListCodeSecurityIntegrationsRequest, options?: RequestOptions): ApiPromise<ListCodeSecurityIntegrationsResponse, Codesecurity.ListCodeSecurityIntegrationsError>`
- **Wire**: `POST /codesecurity/integration/list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCodeSecurityIntegrationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.ListCodeSecurityIntegrationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.ListCodeSecurityIntegrationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCodeSecurityIntegrationsResponse` | `listCodeSecurityIntegrationsResponseSchema` | `src/models/list-code-security-integrations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCodeSecurityScanConfigurationAssociations

- **Signature**: `listCodeSecurityScanConfigurationAssociations(request?: Codesecurity.ListCodeSecurityScanConfigurationAssociationsRequest, options?: RequestOptions): ApiPromise<ListCodeSecurityScanConfigurationAssociationsResponse, Codesecurity.ListCodeSecurityScanConfigurationAssociationsError>`
- **Wire**: `POST /codesecurity/scan-configuration/associations/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCodeSecurityScanConfigurationAssociationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.ListCodeSecurityScanConfigurationAssociationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.ListCodeSecurityScanConfigurationAssociationsRequest` (3):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |
| `body` | `body` | `CodesecurityScanConfigurationAssociationsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationAssociationsListRequest` | `codesecurityScanConfigurationAssociationsListRequestSchema` | `src/models/codesecurity-scan-configuration-associations-list-request.ts` |
| `ListCodeSecurityScanConfigurationAssociationsResponse` | `listCodeSecurityScanConfigurationAssociationsResponseSchema` | `src/models/list-code-security-scan-configuration-associations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listCodeSecurityScanConfigurations

- **Signature**: `listCodeSecurityScanConfigurations(request?: Codesecurity.ListCodeSecurityScanConfigurationsRequest, options?: RequestOptions): ApiPromise<ListCodeSecurityScanConfigurationsResponse, Codesecurity.ListCodeSecurityScanConfigurationsError>`
- **Wire**: `POST /codesecurity/scan-configuration/list`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListCodeSecurityScanConfigurationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.ListCodeSecurityScanConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.ListCodeSecurityScanConfigurationsRequest` (2):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `nextToken` | `query` | `string` | no |
| `maxResults` | `query` | `number` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ListCodeSecurityScanConfigurationsResponse` | `listCodeSecurityScanConfigurationsResponseSchema` | `src/models/list-code-security-scan-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### startCodeSecurityScan

- **Signature**: `startCodeSecurityScan(request?: Codesecurity.StartCodeSecurityScanRequest, options?: RequestOptions): ApiPromise<StartCodeSecurityScanResponse, Codesecurity.StartCodeSecurityScanError>`
- **Wire**: `POST /codesecurity/scan/start`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `StartCodeSecurityScanResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.StartCodeSecurityScanError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.StartCodeSecurityScanRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanStartRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanStartRequest` | `codesecurityScanStartRequestSchema` | `src/models/codesecurity-scan-start-request.ts` |
| `StartCodeSecurityScanResponse` | `startCodeSecurityScanResponseSchema` | `src/models/start-code-security-scan-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCodeSecurityIntegration

- **Signature**: `updateCodeSecurityIntegration(request?: Codesecurity.UpdateCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise<UpdateCodeSecurityIntegrationResponse, Codesecurity.UpdateCodeSecurityIntegrationError>`
- **Wire**: `POST /codesecurity/integration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCodeSecurityIntegrationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.UpdateCodeSecurityIntegrationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.UpdateCodeSecurityIntegrationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityIntegrationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityIntegrationUpdateRequest` | `codesecurityIntegrationUpdateRequestSchema` | `src/models/codesecurity-integration-update-request.ts` |
| `UpdateCodeSecurityIntegrationResponse` | `updateCodeSecurityIntegrationResponseSchema` | `src/models/update-code-security-integration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateCodeSecurityScanConfiguration

- **Signature**: `updateCodeSecurityScanConfiguration(request?: Codesecurity.UpdateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateCodeSecurityScanConfigurationResponse, Codesecurity.UpdateCodeSecurityScanConfigurationError>`
- **Wire**: `POST /codesecurity/scan-configuration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateCodeSecurityScanConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Codesecurity.UpdateCodeSecurityScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Codesecurity.UpdateCodeSecurityScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `CodesecurityScanConfigurationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `CodesecurityScanConfigurationUpdateRequest` | `codesecurityScanConfigurationUpdateRequestSchema` | `src/models/codesecurity-scan-configuration-update-request.ts` |
| `UpdateCodeSecurityScanConfigurationResponse` | `updateCodeSecurityScanConfigurationResponseSchema` | `src/models/update-code-security-scan-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

