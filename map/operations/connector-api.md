<!-- Generated file — do not edit; regenerated with the SDK. -->

# ConnectorApi — operations

Accessor: `client.connectorApi` · Source: `src/resources/connector-api.ts` · 4 operations · Request and error types: namespace `ConnectorApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createConnector

- **Signature**: `createConnector(request?: ConnectorApi.CreateConnectorRequest, options?: RequestOptions): ApiPromise<CreateConnectorResponse, ConnectorApi.CreateConnectorError>`
- **Wire**: `POST /connector/create`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `CreateConnectorResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `ConnectorApi.CreateConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.CreateConnectorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorCreateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorCreateRequest` | `connectorCreateRequestSchema` | `src/models/connector-create-request.ts` |
| `CreateConnectorResponse` | `createConnectorResponseSchema` | `src/models/create-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### deleteConnector

- **Signature**: `deleteConnector(request?: ConnectorApi.DeleteConnectorRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, ConnectorApi.DeleteConnectorError>`
- **Wire**: `POST /connector/delete`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `ConnectorApi.DeleteConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.DeleteConnectorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorDeleteRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorDeleteRequest` | `connectorDeleteRequestSchema` | `src/models/connector-delete-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listConnectors

- **Signature**: `listConnectors(request?: ConnectorApi.ListConnectorsRequest, options?: RequestOptions): ApiPromise<ListConnectorsResponse, ConnectorApi.ListConnectorsError>`
- **Wire**: `POST /connector/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConnectorsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `ConnectorApi.ListConnectorsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.ListConnectorsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorListRequest` | `connectorListRequestSchema` | `src/models/connector-list-request.ts` |
| `ListConnectorsResponse` | `listConnectorsResponseSchema` | `src/models/list-connectors-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateConnector

- **Signature**: `updateConnector(request?: ConnectorApi.UpdateConnectorRequest, options?: RequestOptions): ApiPromise<UpdateConnectorResponse, ConnectorApi.UpdateConnectorError>`
- **Wire**: `POST /connector/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateConnectorResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `ConnectorApi.UpdateConnectorError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `ConnectorApi.UpdateConnectorRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorUpdateRequest` | `connectorUpdateRequestSchema` | `src/models/connector-update-request.ts` |
| `UpdateConnectorResponse` | `updateConnectorResponseSchema` | `src/models/update-connector-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

