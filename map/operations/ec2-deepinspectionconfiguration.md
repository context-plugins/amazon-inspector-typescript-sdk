<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ec2Deepinspectionconfiguration — operations

Accessor: `client.ec2Deepinspectionconfiguration` · Source: `src/resources/ec2-deepinspectionconfiguration.ts` · 3 operations · Request and error types: namespace `Ec2Deepinspectionconfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### getEc2DeepInspectionConfiguration

- **Signature**: `getEc2DeepInspectionConfiguration(options?: RequestOptions): ApiPromise<GetEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError>`
- **Wire**: `POST /ec2deepinspectionconfiguration/get`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetEc2DeepInspectionConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `GetEc2DeepInspectionConfigurationResponse` | `getEc2DeepInspectionConfigurationResponseSchema` | `src/models/get-ec2-deep-inspection-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |

### updateEc2DeepInspectionConfiguration

- **Signature**: `updateEc2DeepInspectionConfiguration(request?: Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError>`
- **Wire**: `POST /ec2deepinspectionconfiguration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateEc2DeepInspectionConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Ec2DeepinspectionconfigurationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Ec2DeepinspectionconfigurationUpdateRequest` | `ec2DeepinspectionconfigurationUpdateRequestSchema` | `src/models/ec2-deepinspectionconfiguration-update-request.ts` |
| `UpdateEc2DeepInspectionConfigurationResponse` | `updateEc2DeepInspectionConfigurationResponseSchema` | `src/models/update-ec2-deep-inspection-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateOrgEc2DeepInspectionConfiguration

- **Signature**: `updateOrgEc2DeepInspectionConfiguration(request?: Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError>`
- **Wire**: `POST /ec2deepinspectionconfiguration/org/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Ec2DeepinspectionconfigurationOrgUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Ec2DeepinspectionconfigurationOrgUpdateRequest` | `ec2DeepinspectionconfigurationOrgUpdateRequestSchema` | `src/models/ec2-deepinspectionconfiguration-org-update-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

