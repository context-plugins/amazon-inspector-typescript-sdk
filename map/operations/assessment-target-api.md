<!-- Generated file — do not edit; regenerated with the SDK. -->

# AssessmentTargetApi — operations

Accessor: `client.assessmentTargetApi` · Source: `src/resources/assessment-target-api.ts` · 5 operations · Request and error types: namespace `AssessmentTargetApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssessmentTarget

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAssessmentTarget(request: AssessmentTargetApi.CreateAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTargetApi.CreateAssessmentTargetError>`
- **Wire**: `POST /#CreateAssessmentTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTargetApi.CreateAssessmentTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTargetApi.CreateAssessmentTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInspector2AssessmentTargetApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInspector2AssessmentTargetApi` | `xAmzTargetInspector2AssessmentTargetApiSchema` | `src/models/xamz-target-inspector2-assessment-target-api.ts` |

### deleteAssessmentTarget

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAssessmentTarget(request: AssessmentTargetApi.DeleteAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTargetApi.DeleteAssessmentTargetError>`
- **Wire**: `POST /#DeleteAssessmentTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTargetApi.DeleteAssessmentTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTargetApi.DeleteAssessmentTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAssessmentTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAssessmentTarget` | `xAmzTargetDeleteAssessmentTargetSchema` | `src/models/xamz-target-delete-assessment-target.ts` |

### describeAssessmentTargets

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAssessmentTargets(request: AssessmentTargetApi.DescribeAssessmentTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTargetApi.DescribeAssessmentTargetsError>`
- **Wire**: `POST /#DescribeAssessmentTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTargetApi.DescribeAssessmentTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTargetApi.DescribeAssessmentTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAssessmentTargets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAssessmentTargets` | `xAmzTargetDescribeAssessmentTargetsSchema` | `src/models/xamz-target-describe-assessment-targets.ts` |

### listAssessmentTargets

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssessmentTargets(request: AssessmentTargetApi.ListAssessmentTargetsRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTargetApi.ListAssessmentTargetsError>`
- **Wire**: `POST /#ListAssessmentTargets`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTargetApi.ListAssessmentTargetsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTargetApi.ListAssessmentTargetsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssessmentTargets` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssessmentTargets` | `xAmzTargetListAssessmentTargetsSchema` | `src/models/xamz-target-list-assessment-targets.ts` |

### updateAssessmentTarget

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `updateAssessmentTarget(request: AssessmentTargetApi.UpdateAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTargetApi.UpdateAssessmentTargetError>`
- **Wire**: `POST /#UpdateAssessmentTarget`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTargetApi.UpdateAssessmentTargetError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTargetApi.UpdateAssessmentTargetRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUpdateAssessmentTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUpdateAssessmentTarget` | `xAmzTargetUpdateAssessmentTargetSchema` | `src/models/xamz-target-update-assessment-target.ts` |

