<!-- Generated file — do not edit; regenerated with the SDK. -->

# Ec2Deepinspectionstatus — operations

Accessor: `client.ec2Deepinspectionstatus` · Source: `src/resources/ec2-deepinspectionstatus.ts` · 2 operations · Request and error types: namespace `Ec2Deepinspectionstatus`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### batchGetMemberEc2DeepInspectionStatus

- **Signature**: `batchGetMemberEc2DeepInspectionStatus(request?: Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusRequest, options?: RequestOptions): ApiPromise<BatchGetMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError>`
- **Wire**: `POST /ec2deepinspectionstatus/member/batch/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchGetMemberEc2DeepInspectionStatusResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Ec2DeepinspectionstatusMemberBatchGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Ec2DeepinspectionstatusMemberBatchGetRequest` | `ec2DeepinspectionstatusMemberBatchGetRequestSchema` | `src/models/ec2-deepinspectionstatus-member-batch-get-request.ts` |
| `BatchGetMemberEc2DeepInspectionStatusResponse` | `batchGetMemberEc2DeepInspectionStatusResponseSchema` | `src/models/batch-get-member-ec2-deep-inspection-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### batchUpdateMemberEc2DeepInspectionStatus

- **Signature**: `batchUpdateMemberEc2DeepInspectionStatus(request?: Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusRequest, options?: RequestOptions): ApiPromise<BatchUpdateMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError>`
- **Wire**: `POST /ec2deepinspectionstatus/member/batch/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `BatchUpdateMemberEc2DeepInspectionStatusResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `Ec2DeepinspectionstatusMemberBatchUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `Ec2DeepinspectionstatusMemberBatchUpdateRequest` | `ec2DeepinspectionstatusMemberBatchUpdateRequestSchema` | `src/models/ec2-deepinspectionstatus-member-batch-update-request.ts` |
| `BatchUpdateMemberEc2DeepInspectionStatusResponse` | `batchUpdateMemberEc2DeepInspectionStatusResponseSchema` | `src/models/batch-update-member-ec2-deep-inspection-status-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

