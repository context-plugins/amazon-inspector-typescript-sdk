<!-- Generated file — do not edit; regenerated with the SDK. -->

# AssessmentRunApi — operations

Accessor: `client.assessmentRunApi` · Source: `src/resources/assessment-run-api.ts` · 5 operations · Request and error types: namespace `AssessmentRunApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### deleteAssessmentRun

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAssessmentRun(request: AssessmentRunApi.DeleteAssessmentRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentRunApi.DeleteAssessmentRunError>`
- **Wire**: `POST /#DeleteAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentRunApi.DeleteAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentRunApi.DeleteAssessmentRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTarget` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTarget` | `xAmzTargetSchema` | `src/models/xamz-target.ts` |

### describeAssessmentRuns

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAssessmentRuns(request: AssessmentRunApi.DescribeAssessmentRunsRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentRunApi.DescribeAssessmentRunsError>`
- **Wire**: `POST /#DescribeAssessmentRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentRunApi.DescribeAssessmentRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentRunApi.DescribeAssessmentRunsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAssessmentRuns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAssessmentRuns` | `xAmzTargetDescribeAssessmentRunsSchema` | `src/models/xamz-target-describe-assessment-runs.ts` |

### listAssessmentRuns

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssessmentRuns(request: AssessmentRunApi.ListAssessmentRunsRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentRunApi.ListAssessmentRunsError>`
- **Wire**: `POST /#ListAssessmentRuns`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentRunApi.ListAssessmentRunsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentRunApi.ListAssessmentRunsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssessmentRuns` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssessmentRuns` | `xAmzTargetListAssessmentRunsSchema` | `src/models/xamz-target-list-assessment-runs.ts` |

### startAssessmentRun

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `startAssessmentRun(request: AssessmentRunApi.StartAssessmentRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentRunApi.StartAssessmentRunError>`
- **Wire**: `POST /#StartAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentRunApi.StartAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentRunApi.StartAssessmentRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStartAssessmentRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStartAssessmentRun` | `xAmzTargetStartAssessmentRunSchema` | `src/models/xamz-target-start-assessment-run.ts` |

### stopAssessmentRun

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `stopAssessmentRun(request: AssessmentRunApi.StopAssessmentRunRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentRunApi.StopAssessmentRunError>`
- **Wire**: `POST /#StopAssessmentRun`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentRunApi.StopAssessmentRunError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentRunApi.StopAssessmentRunRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetStopAssessmentRun` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetStopAssessmentRun` | `xAmzTargetStopAssessmentRunSchema` | `src/models/xamz-target-stop-assessment-run.ts` |

