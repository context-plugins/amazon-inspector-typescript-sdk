<!-- Generated file — do not edit; regenerated with the SDK. -->

# Vulnerabilities — operations

Accessor: `client.vulnerabilities` · Source: `src/resources/vulnerabilities.ts` · 1 operation · Request and error types: namespace `Vulnerabilities`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### searchVulnerabilities

- **Signature**: `searchVulnerabilities(request?: Vulnerabilities.SearchVulnerabilitiesRequest, options?: RequestOptions): ApiPromise<SearchVulnerabilitiesResponse, Vulnerabilities.SearchVulnerabilitiesError>`
- **Wire**: `POST /vulnerabilities/search`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `SearchVulnerabilitiesResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Vulnerabilities.SearchVulnerabilitiesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Vulnerabilities.SearchVulnerabilitiesRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `VulnerabilitiesSearchRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `VulnerabilitiesSearchRequest` | `vulnerabilitiesSearchRequestSchema` | `src/models/vulnerabilities-search-request.ts` |
| `SearchVulnerabilitiesResponse` | `searchVulnerabilitiesResponseSchema` | `src/models/search-vulnerabilities-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

