<!-- Generated file — do not edit; regenerated with the SDK. -->

# Operations — operations

Accessor: `client.operations` · Source: `src/resources/operations.ts` · 23 operations · Request and error types: namespace `Operations`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### addAttributesToFindings

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `addAttributesToFindings(request: Operations.AddAttributesToFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.AddAttributesToFindingsError>`
- **Wire**: `POST /#AddAttributesToFindings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.AddAttributesToFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.AddAttributesToFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetAddAttributesToFindings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetAddAttributesToFindings` | `xAmzTargetAddAttributesToFindingsSchema` | `src/models/xamz-target-add-attributes-to-findings.ts` |

### createExclusionsPreview

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createExclusionsPreview(request: Operations.CreateExclusionsPreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateExclusionsPreviewError>`
- **Wire**: `POST /#CreateExclusionsPreview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.CreateExclusionsPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateExclusionsPreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateExclusionsPreview` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateExclusionsPreview` | `xAmzTargetCreateExclusionsPreviewSchema` | `src/models/xamz-target-create-exclusions-preview.ts` |

### createResourceGroup

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `createResourceGroup(request: Operations.CreateResourceGroupRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.CreateResourceGroupError>`
- **Wire**: `POST /#CreateResourceGroup`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.CreateResourceGroupError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.CreateResourceGroupRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetCreateResourceGroup` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetCreateResourceGroup` | `xAmzTargetCreateResourceGroupSchema` | `src/models/xamz-target-create-resource-group.ts` |

### describeCrossAccountAccessRole

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeCrossAccountAccessRole(request: Operations.DescribeCrossAccountAccessRoleRequest, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeCrossAccountAccessRoleError>`
- **Wire**: `POST /#DescribeCrossAccountAccessRole`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.DescribeCrossAccountAccessRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeCrossAccountAccessRoleRequest` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeCrossAccountAccessRole` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeCrossAccountAccessRole` | `xAmzTargetDescribeCrossAccountAccessRoleSchema` | `src/models/xamz-target-describe-cross-account-access-role.ts` |

### describeExclusions

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeExclusions(request: Operations.DescribeExclusionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeExclusionsError>`
- **Wire**: `POST /#DescribeExclusions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.DescribeExclusionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeExclusionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeExclusions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeExclusions` | `xAmzTargetDescribeExclusionsSchema` | `src/models/xamz-target-describe-exclusions.ts` |

### describeResourceGroups

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeResourceGroups(request: Operations.DescribeResourceGroupsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeResourceGroupsError>`
- **Wire**: `POST /#DescribeResourceGroups`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.DescribeResourceGroupsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeResourceGroupsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeResourceGroups` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeResourceGroups` | `xAmzTargetDescribeResourceGroupsSchema` | `src/models/xamz-target-describe-resource-groups.ts` |

### describeRulesPackages

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `describeRulesPackages(request: Operations.DescribeRulesPackagesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.DescribeRulesPackagesError>`
- **Wire**: `POST /#DescribeRulesPackages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.DescribeRulesPackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.DescribeRulesPackagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetDescribeRulesPackages` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetDescribeRulesPackages` | `xAmzTargetDescribeRulesPackagesSchema` | `src/models/xamz-target-describe-rules-packages.ts` |

### getAssessmentReport

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getAssessmentReport(request: Operations.GetAssessmentReportRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetAssessmentReportError>`
- **Wire**: `POST /#GetAssessmentReport`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.GetAssessmentReportError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error400"` [400] no body · `"error500"` [500] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetAssessmentReportRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetAssessmentReport` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetAssessmentReport` | `xAmzTargetGetAssessmentReportSchema` | `src/models/xamz-target-get-assessment-report.ts` |

### getClustersForImage

- **Signature**: `getClustersForImage(request?: Operations.GetClustersForImageRequest, options?: RequestOptions): ApiPromise<GetClustersForImageResponse, Operations.GetClustersForImageError>`
- **Wire**: `POST /cluster/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetClustersForImageResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.GetClustersForImageError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetClustersForImageRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ClusterGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ClusterGetRequest` | `clusterGetRequestSchema` | `src/models/cluster-get-request.ts` |
| `GetClustersForImageResponse` | `getClustersForImageResponseSchema` | `src/models/get-clusters-for-image-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getExclusionsPreview

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getExclusionsPreview(request: Operations.GetExclusionsPreviewRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetExclusionsPreviewError>`
- **Wire**: `POST /#GetExclusionsPreview`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.GetExclusionsPreviewError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetExclusionsPreviewRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetExclusionsPreview` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetExclusionsPreview` | `xAmzTargetGetExclusionsPreviewSchema` | `src/models/xamz-target-get-exclusions-preview.ts` |

### getTelemetryMetadata

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `getTelemetryMetadata(request: Operations.GetTelemetryMetadataRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.GetTelemetryMetadataError>`
- **Wire**: `POST /#GetTelemetryMetadata`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.GetTelemetryMetadataError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.GetTelemetryMetadataRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetGetTelemetryMetadata` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetGetTelemetryMetadata` | `xAmzTargetGetTelemetryMetadataSchema` | `src/models/xamz-target-get-telemetry-metadata.ts` |

### listAssessmentRunAgents

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listAssessmentRunAgents(request: Operations.ListAssessmentRunAgentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListAssessmentRunAgentsError>`
- **Wire**: `POST /#ListAssessmentRunAgents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ListAssessmentRunAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListAssessmentRunAgentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListAssessmentRunAgents` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListAssessmentRunAgents` | `xAmzTargetListAssessmentRunAgentsSchema` | `src/models/xamz-target-list-assessment-run-agents.ts` |

### listConnectorScanConfigurations

- **Signature**: `listConnectorScanConfigurations(request?: Operations.ListConnectorScanConfigurationsRequest, options?: RequestOptions): ApiPromise<ListConnectorScanConfigurationsResponse, Operations.ListConnectorScanConfigurationsError>`
- **Wire**: `POST /connectorscanconfigurations/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListConnectorScanConfigurationsResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ListConnectorScanConfigurationsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListConnectorScanConfigurationsRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorscanconfigurationsListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorscanconfigurationsListRequest` | `connectorscanconfigurationsListRequestSchema` | `src/models/connectorscanconfigurations-list-request.ts` |
| `ListConnectorScanConfigurationsResponse` | `listConnectorScanConfigurationsResponseSchema` | `src/models/list-connector-scan-configurations-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listEventSubscriptions

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listEventSubscriptions(request: Operations.ListEventSubscriptionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListEventSubscriptionsError>`
- **Wire**: `POST /#ListEventSubscriptions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ListEventSubscriptionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListEventSubscriptionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListEventSubscriptions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListEventSubscriptions` | `xAmzTargetListEventSubscriptionsSchema` | `src/models/xamz-target-list-event-subscriptions.ts` |

### listExclusions

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listExclusions(request: Operations.ListExclusionsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListExclusionsError>`
- **Wire**: `POST /#ListExclusions`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ListExclusionsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListExclusionsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListExclusions` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListExclusions` | `xAmzTargetListExclusionsSchema` | `src/models/xamz-target-list-exclusions.ts` |

### listRulesPackages

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `listRulesPackages(request: Operations.ListRulesPackagesRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.ListRulesPackagesError>`
- **Wire**: `POST /#ListRulesPackages`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ListRulesPackagesError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ListRulesPackagesRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetListRulesPackages` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetListRulesPackages` | `xAmzTargetListRulesPackagesSchema` | `src/models/xamz-target-list-rules-packages.ts` |

### previewAgents

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `previewAgents(request: Operations.PreviewAgentsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.PreviewAgentsError>`
- **Wire**: `POST /#PreviewAgents`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.PreviewAgentsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.PreviewAgentsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetInspector2OperationsApi` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetInspector2OperationsApi` | `xAmzTargetInspector2OperationsApiSchema` | `src/models/xamz-target-inspector2-operations-api.ts` |

### registerCrossAccountAccessRole

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `registerCrossAccountAccessRole(request: Operations.RegisterCrossAccountAccessRoleRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RegisterCrossAccountAccessRoleError>`
- **Wire**: `POST /#RegisterCrossAccountAccessRole`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.RegisterCrossAccountAccessRoleError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RegisterCrossAccountAccessRoleRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRegisterCrossAccountAccessRole` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRegisterCrossAccountAccessRole` | `xAmzTargetRegisterCrossAccountAccessRoleSchema` | `src/models/xamz-target-register-cross-account-access-role.ts` |

### removeAttributesFromFindings

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `removeAttributesFromFindings(request: Operations.RemoveAttributesFromFindingsRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.RemoveAttributesFromFindingsError>`
- **Wire**: `POST /#RemoveAttributesFromFindings`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.RemoveAttributesFromFindingsError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.RemoveAttributesFromFindingsRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetRemoveAttributesFromFindings` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetRemoveAttributesFromFindings` | `xAmzTargetRemoveAttributesFromFindingsSchema` | `src/models/xamz-target-remove-attributes-from-findings.ts` |

### scanSbom

- **Server**: `tertiary` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `scanSbom(request?: Operations.ScanSbomRequestParams, options?: RequestOptions): ApiPromise<ScanSbomResponse, Operations.ScanSbomError>`
- **Wire**: `POST /scan/sbom`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ScanSbomResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.ScanSbomError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"inspectorScanInternalServerException"` [500] `InspectorScanInternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"inspectorScanValidationException"` [400] `InspectorScanValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.ScanSbomRequestParams` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ScanSbomRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ScanSbomRequest` | `scanSbomRequestSchema` | `src/models/scan-sbom-request.ts` |
| `ScanSbomResponse` | `scanSbomResponseSchema` | `src/models/scan-sbom-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InspectorScanInternalServerException` | `inspectorScanInternalServerExceptionSchema` | `src/models/inspector-scan-internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `InspectorScanValidationException` | `inspectorScanValidationExceptionSchema` | `src/models/inspector-scan-validation-exception.ts` |

### subscribeToEvent

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `subscribeToEvent(request: Operations.SubscribeToEventRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.SubscribeToEventError>`
- **Wire**: `POST /#SubscribeToEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.SubscribeToEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.SubscribeToEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetSubscribeToEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetSubscribeToEvent` | `xAmzTargetSubscribeToEventSchema` | `src/models/xamz-target-subscribe-to-event.ts` |

### unsubscribeFromEvent

- **Server**: `defaultInspector2AssessmentRunApi` — not the `default` group; see Servers & auth in sdk-map.md
- **Signature**: `unsubscribeFromEvent(request: Operations.UnsubscribeFromEventRequestParams, options?: RequestOptions): ApiPromise<undefined, Operations.UnsubscribeFromEventError>`
- **Wire**: `POST /#UnsubscribeFromEvent`
- **Auth**: `sigv4`
- **Request body**: none — no `Content-Type` header is sent
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `undefined` — the operation resolves to nothing
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.UnsubscribeFromEventError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"error403"` [403] no body · `"error500"` [500] no body · `"error400"` [400] no body · `"error503"` [503] no body · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UnsubscribeFromEventRequestParams` (1):

| Field | Channel | Wire | Type | Req |
| --- | --- | --- | --- | --- |
| `xAmzTarget` | `header` | `X-Amz-Target` | `XAmzTargetUnsubscribeFromEvent` | yes |

| Type | Schema value | Source |
| --- | --- | --- |
| `XAmzTargetUnsubscribeFromEvent` | `xAmzTargetUnsubscribeFromEventSchema` | `src/models/xamz-target-unsubscribe-from-event.ts` |

### updateConnectorScanConfiguration

- **Signature**: `updateConnectorScanConfiguration(request?: Operations.UpdateConnectorScanConfigurationRequest, options?: RequestOptions): ApiPromise<Record<string, unknown>, Operations.UpdateConnectorScanConfigurationError>`
- **Wire**: `POST /connectorscanconfiguration/update`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `Record<string, unknown>` — a bare `application/json` map; the success type *is* the map
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Operations.UpdateConnectorScanConfigurationError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"conflictException"` [409] `ConflictException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Operations.UpdateConnectorScanConfigurationRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `ConnectorscanconfigurationUpdateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `ConnectorscanconfigurationUpdateRequest` | `connectorscanconfigurationUpdateRequestSchema` | `src/models/connectorscanconfiguration-update-request.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `ConflictException` | `conflictExceptionSchema` | `src/models/conflict-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

