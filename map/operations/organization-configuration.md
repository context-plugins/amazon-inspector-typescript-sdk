<!-- Generated file — do not edit; regenerated with the SDK. -->

# OrganizationConfiguration — operations

Accessor: `client.organizationConfiguration` · Source: `src/resources/organization-configuration.ts` · 2 operations · Request and error types: namespace `OrganizationConfiguration`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### describeOrganizationConfiguration

- **Signature**: `describeOrganizationConfiguration(options?: RequestOptions): ApiPromise<DescribeOrganizationConfigurationResponse, OrganizationConfiguration.DescribeOrganizationConfigurationError>`
- **Wire**: `POST /organizationconfiguration/describe`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DescribeOrganizationConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `OrganizationConfiguration.DescribeOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

| Type | Schema value | Source |
| --- | --- | --- |
| `DescribeOrganizationConfigurationResponse` | `describeOrganizationConfigurationResponseSchema` | `src/models/describe-organization-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### updateOrganizationConfiguration

- **Signature**: `updateOrganizationConfiguration(request?: OrganizationConfiguration.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise<UpdateOrganizationConfigurationResponse, OrganizationConfiguration.UpdateOrganizationConfigurationError>`
- **Wire**: `POST /organizationconfiguration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `UpdateOrganizationConfigurationResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `OrganizationConfiguration.UpdateOrganizationConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `OrganizationConfiguration.UpdateOrganizationConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `UpdateOrganizationConfigurationResponse` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `UpdateOrganizationConfigurationResponse` | `updateOrganizationConfigurationResponseSchema` | `src/models/update-organization-configuration-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

