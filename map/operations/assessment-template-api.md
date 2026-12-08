<!-- Generated file — do not edit; regenerated with the SDK. -->

# AssessmentTemplateApi — operations

Accessor: `client.assessmentTemplateApi` · Source: `src/resources/assessment-template-api.ts` · 4 operations · Request and error types: namespace `AssessmentTemplateApi`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### createAssessmentTemplate

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createAssessmentTemplate(request: AssessmentTemplateApi.CreateAssessmentTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTemplateApi.CreateAssessmentTemplateError>`
- **Wire**: `POST /#CreateAssessmentTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTemplateApi.CreateAssessmentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTemplateApi.CreateAssessmentTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInspector2AssessmentTemplateApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInspector2AssessmentTemplateApi` | `xAmzTargetInspector2AssessmentTemplateApiSchema` | `src/models/xamz-target-inspector2-assessment-template-api.ts` |

### deleteAssessmentTemplate

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `deleteAssessmentTemplate(request: AssessmentTemplateApi.DeleteAssessmentTemplateRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTemplateApi.DeleteAssessmentTemplateError>`
- **Wire**: `POST /#DeleteAssessmentTemplate`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTemplateApi.DeleteAssessmentTemplateError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTemplateApi.DeleteAssessmentTemplateRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDeleteAssessmentTemplate` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDeleteAssessmentTemplate` | `xAmzTargetDeleteAssessmentTemplateSchema` | `src/models/xamz-target-delete-assessment-template.ts` |

### describeAssessmentTemplates

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeAssessmentTemplates(request: AssessmentTemplateApi.DescribeAssessmentTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTemplateApi.DescribeAssessmentTemplatesError>`
- **Wire**: `POST /#DescribeAssessmentTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTemplateApi.DescribeAssessmentTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTemplateApi.DescribeAssessmentTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeAssessmentTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeAssessmentTemplates` | `xAmzTargetDescribeAssessmentTemplatesSchema` | `src/models/xamz-target-describe-assessment-templates.ts` |

### listAssessmentTemplates

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssessmentTemplates(request: AssessmentTemplateApi.ListAssessmentTemplatesRequestParams, options?: RequestOptions): ApiPromise<undefined, AssessmentTemplateApi.ListAssessmentTemplatesError>`
- **Wire**: `POST /#ListAssessmentTemplates`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `AssessmentTemplateApi.ListAssessmentTemplatesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `AssessmentTemplateApi.ListAssessmentTemplatesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssessmentTemplates` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssessmentTemplates` | `xAmzTargetListAssessmentTemplatesSchema` | `src/models/xamz-target-list-assessment-templates.ts` |

