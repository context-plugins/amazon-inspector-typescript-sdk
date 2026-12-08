<!-- Generated file — do not edit; regenerated with the SDK. -->

# FreetrialinfoApi — operations

Accessor: `client.freetrialinfoApi` · Source: `src/resources/freetrialinfo-api.ts` · 1 operation · Request and error types: namespace `FreetrialinfoApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetFreeTrialInfo

- **Signature**: `batchGetFreeTrialInfo(request?: FreetrialinfoApi.BatchGetFreeTrialInfoRequest, options?: RequestOptions): ApiPromise<BatchGetFreeTrialInfoResponse, FreetrialinfoApi.BatchGetFreeTrialInfoError>`
- **Wire**: `POST /freetrialinfo/batchget`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetFreeTrialInfoResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `FreetrialinfoApi.BatchGetFreeTrialInfoError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `FreetrialinfoApi.BatchGetFreeTrialInfoRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `FreetrialinfoBatchgetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `FreetrialinfoBatchgetRequest` | `freetrialinfoBatchgetRequestSchema` | `src/models/freetrialinfo-batchget-request.ts` |
| `BatchGetFreeTrialInfoResponse` | `batchGetFreeTrialInfoResponseSchema` | `src/models/batch-get-free-trial-info-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

