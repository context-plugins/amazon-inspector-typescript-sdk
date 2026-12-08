# Reference

> Source: [AmazonInspectorClient](src/client.ts)

## Accountpermissions

> Source: [Accountpermissions](src/resources/accountpermissions.ts)

<details>
<summary><code>listAccountPermissions(request?: Accountpermissions.ListAccountPermissionsRequest, options?: RequestOptions): ApiPromise&lt;ListAccountPermissionsResponse, Accountpermissions.ListAccountPermissionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the permissions an account has to configure Amazon Inspector. If the account is a member account or standalone account with resources managed by an Organizations policy, the operation returns fewer permissions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accountpermissions.listAccountPermissions();
  // TODO: Handle 'response' of type ListAccountPermissionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Accountpermissions.ListAccountPermissionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accountpermissions.listAccountPermissions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccountPermissionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccountpermissionsListRequest](src/models/accountpermissions-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accountpermissions.listAccountPermissions(request)`

- **OnSuccess**: <code>[ListAccountPermissionsResponse](src/models/list-account-permissions-response.ts)</code>
- **OnError**: throws <code>[Accountpermissions.ListAccountPermissionsError](src/resources/accountpermissions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accountpermissions.listAccountPermissions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccountPermissionsResponse, Accountpermissions.ListAccountPermissionsError&gt;</code>, with `result.value` of type <code>[ListAccountPermissionsResponse](src/models/list-account-permissions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssessmentRunApi

> Source: [AssessmentRunApi](src/resources/assessment-run-api.ts)

<details>
<summary><code>deleteAssessmentRun(request: AssessmentRunApi.DeleteAssessmentRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentRunApi.DeleteAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the assessment run that is specified by the ARN of the assessment run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentRunApi.deleteAssessmentRun({
    xAmzTarget: XAmzTarget.InspectorServiceDeleteAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentRunApi.DeleteAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentRunApi
  .deleteAssessmentRun({ xAmzTarget: XAmzTarget.InspectorServiceDeleteAssessmentRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTarget](src/models/xamz-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentRunApi.deleteAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentRunApi.DeleteAssessmentRunError](src/resources/assessment-run-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentRunApi.deleteAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentRunApi.DeleteAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssessmentRuns(request: AssessmentRunApi.DescribeAssessmentRunsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentRunApi.DescribeAssessmentRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the assessment runs that are specified by the ARNs of the assessment runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentRunApi.describeAssessmentRuns({
    xAmzTarget: XAmzTargetDescribeAssessmentRuns.InspectorServiceDescribeAssessmentRuns,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentRunApi.DescribeAssessmentRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentRunApi
  .describeAssessmentRuns({
    xAmzTarget: XAmzTargetDescribeAssessmentRuns.InspectorServiceDescribeAssessmentRuns,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAssessmentRuns](src/models/xamz-target-describe-assessment-runs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentRunApi.describeAssessmentRuns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentRunApi.DescribeAssessmentRunsError](src/resources/assessment-run-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentRunApi.describeAssessmentRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentRunApi.DescribeAssessmentRunsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentRuns(request: AssessmentRunApi.ListAssessmentRunsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentRunApi.ListAssessmentRunsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the assessment runs that correspond to the assessment templates that are specified by the ARNs of the assessment templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentRunApi.listAssessmentRuns({
    xAmzTarget: XAmzTargetListAssessmentRuns.InspectorServiceListAssessmentRuns,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentRunApi.ListAssessmentRunsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentRunApi
  .listAssessmentRuns({ xAmzTarget: XAmzTargetListAssessmentRuns.InspectorServiceListAssessmentRuns })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssessmentRuns](src/models/xamz-target-list-assessment-runs.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentRunApi.listAssessmentRuns(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentRunApi.ListAssessmentRunsError](src/resources/assessment-run-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentRunApi.listAssessmentRuns(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentRunApi.ListAssessmentRunsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startAssessmentRun(request: AssessmentRunApi.StartAssessmentRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentRunApi.StartAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the assessment run specified by the ARN of the assessment template. For this API to function properly, you must not exceed the limit of running up to 500 concurrent agents per AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentRunApi.startAssessmentRun({
    xAmzTarget: XAmzTargetStartAssessmentRun.InspectorServiceStartAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentRunApi.StartAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentRunApi
  .startAssessmentRun({ xAmzTarget: XAmzTargetStartAssessmentRun.InspectorServiceStartAssessmentRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStartAssessmentRun](src/models/xamz-target-start-assessment-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentRunApi.startAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentRunApi.StartAssessmentRunError](src/resources/assessment-run-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentRunApi.startAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentRunApi.StartAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopAssessmentRun(request: AssessmentRunApi.StopAssessmentRunRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentRunApi.StopAssessmentRunError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops the assessment run that is specified by the ARN of the assessment run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentRunApi.stopAssessmentRun({
    xAmzTarget: XAmzTargetStopAssessmentRun.InspectorServiceStopAssessmentRun,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentRunApi.StopAssessmentRunError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentRunApi
  .stopAssessmentRun({ xAmzTarget: XAmzTargetStopAssessmentRun.InspectorServiceStopAssessmentRun })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetStopAssessmentRun](src/models/xamz-target-stop-assessment-run.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentRunApi.stopAssessmentRun(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentRunApi.StopAssessmentRunError](src/resources/assessment-run-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentRunApi.stopAssessmentRun(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentRunApi.StopAssessmentRunError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssessmentTargetApi

> Source: [AssessmentTargetApi](src/resources/assessment-target-api.ts)

<details>
<summary><code>createAssessmentTarget(request: AssessmentTargetApi.CreateAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTargetApi.CreateAssessmentTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new assessment target using the ARN of the resource group that is generated by CreateResourceGroup. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments. You can create up to 50 assessment targets per AWS account. You can run up to 500 concurrent agents per AWS account. For more information, see Amazon Inspector Assessment Targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTargetApi.createAssessmentTarget({
    xAmzTarget: XAmzTargetInspector2AssessmentTargetApi.InspectorServiceCreateAssessmentTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTargetApi.CreateAssessmentTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTargetApi
  .createAssessmentTarget({
    xAmzTarget: XAmzTargetInspector2AssessmentTargetApi.InspectorServiceCreateAssessmentTarget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInspector2AssessmentTargetApi](src/models/xamz-target-inspector2-assessment-target-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTargetApi.createAssessmentTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTargetApi.CreateAssessmentTargetError](src/resources/assessment-target-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTargetApi.createAssessmentTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTargetApi.CreateAssessmentTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssessmentTarget(request: AssessmentTargetApi.DeleteAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTargetApi.DeleteAssessmentTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the assessment target that is specified by the ARN of the assessment target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTargetApi.deleteAssessmentTarget({
    xAmzTarget: XAmzTargetDeleteAssessmentTarget.InspectorServiceDeleteAssessmentTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTargetApi.DeleteAssessmentTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTargetApi
  .deleteAssessmentTarget({
    xAmzTarget: XAmzTargetDeleteAssessmentTarget.InspectorServiceDeleteAssessmentTarget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAssessmentTarget](src/models/xamz-target-delete-assessment-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTargetApi.deleteAssessmentTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTargetApi.DeleteAssessmentTargetError](src/resources/assessment-target-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTargetApi.deleteAssessmentTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTargetApi.DeleteAssessmentTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssessmentTargets(request: AssessmentTargetApi.DescribeAssessmentTargetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTargetApi.DescribeAssessmentTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the assessment targets that are specified by the ARNs of the assessment targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTargetApi.describeAssessmentTargets({
    xAmzTarget: XAmzTargetDescribeAssessmentTargets.InspectorServiceDescribeAssessmentTargets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTargetApi.DescribeAssessmentTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTargetApi
  .describeAssessmentTargets({
    xAmzTarget: XAmzTargetDescribeAssessmentTargets.InspectorServiceDescribeAssessmentTargets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAssessmentTargets](src/models/xamz-target-describe-assessment-targets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTargetApi.describeAssessmentTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTargetApi.DescribeAssessmentTargetsError](src/resources/assessment-target-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTargetApi.describeAssessmentTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTargetApi.DescribeAssessmentTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentTargets(request: AssessmentTargetApi.ListAssessmentTargetsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTargetApi.ListAssessmentTargetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the ARNs of the assessment targets within this AWS account. For more information about assessment targets, see Amazon Inspector Assessment Targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTargetApi.listAssessmentTargets({
    xAmzTarget: XAmzTargetListAssessmentTargets.InspectorServiceListAssessmentTargets,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTargetApi.ListAssessmentTargetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTargetApi
  .listAssessmentTargets({
    xAmzTarget: XAmzTargetListAssessmentTargets.InspectorServiceListAssessmentTargets,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssessmentTargets](src/models/xamz-target-list-assessment-targets.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTargetApi.listAssessmentTargets(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTargetApi.ListAssessmentTargetsError](src/resources/assessment-target-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTargetApi.listAssessmentTargets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTargetApi.ListAssessmentTargetsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssessmentTarget(request: AssessmentTargetApi.UpdateAssessmentTargetRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTargetApi.UpdateAssessmentTargetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the assessment target that is specified by the ARN of the assessment target. If resourceGroupArn is not specified, all EC2 instances in the current AWS account and region are included in the assessment target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTargetApi.updateAssessmentTarget({
    xAmzTarget: XAmzTargetUpdateAssessmentTarget.InspectorServiceUpdateAssessmentTarget,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTargetApi.UpdateAssessmentTargetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTargetApi
  .updateAssessmentTarget({
    xAmzTarget: XAmzTargetUpdateAssessmentTarget.InspectorServiceUpdateAssessmentTarget,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUpdateAssessmentTarget](src/models/xamz-target-update-assessment-target.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTargetApi.updateAssessmentTarget(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTargetApi.UpdateAssessmentTargetError](src/resources/assessment-target-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTargetApi.updateAssessmentTarget(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTargetApi.UpdateAssessmentTargetError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssessmentTemplateApi

> Source: [AssessmentTemplateApi](src/resources/assessment-template-api.ts)

<details>
<summary><code>createAssessmentTemplate(request: AssessmentTemplateApi.CreateAssessmentTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTemplateApi.CreateAssessmentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an assessment template for the assessment target that is specified by the ARN of the assessment target. If the service-linked role isn’t already registered, this action also creates and registers a service-linked role to grant Amazon Inspector access to AWS Services needed to perform security assessments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTemplateApi.createAssessmentTemplate({
    xAmzTarget: XAmzTargetInspector2AssessmentTemplateApi.InspectorServiceCreateAssessmentTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTemplateApi.CreateAssessmentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTemplateApi
  .createAssessmentTemplate({
    xAmzTarget: XAmzTargetInspector2AssessmentTemplateApi.InspectorServiceCreateAssessmentTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInspector2AssessmentTemplateApi](src/models/xamz-target-inspector2-assessment-template-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTemplateApi.createAssessmentTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTemplateApi.CreateAssessmentTemplateError](src/resources/assessment-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTemplateApi.createAssessmentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTemplateApi.CreateAssessmentTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssessmentTemplate(request: AssessmentTemplateApi.DeleteAssessmentTemplateRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTemplateApi.DeleteAssessmentTemplateError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes the assessment template that is specified by the ARN of the assessment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTemplateApi.deleteAssessmentTemplate({
    xAmzTarget: XAmzTargetDeleteAssessmentTemplate.InspectorServiceDeleteAssessmentTemplate,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTemplateApi.DeleteAssessmentTemplateError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTemplateApi
  .deleteAssessmentTemplate({
    xAmzTarget: XAmzTargetDeleteAssessmentTemplate.InspectorServiceDeleteAssessmentTemplate,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDeleteAssessmentTemplate](src/models/xamz-target-delete-assessment-template.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTemplateApi.deleteAssessmentTemplate(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTemplateApi.DeleteAssessmentTemplateError](src/resources/assessment-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTemplateApi.deleteAssessmentTemplate(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTemplateApi.DeleteAssessmentTemplateError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssessmentTemplates(request: AssessmentTemplateApi.DescribeAssessmentTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTemplateApi.DescribeAssessmentTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the assessment templates that are specified by the ARNs of the assessment templates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTemplateApi.describeAssessmentTemplates({
    xAmzTarget: XAmzTargetDescribeAssessmentTemplates.InspectorServiceDescribeAssessmentTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTemplateApi.DescribeAssessmentTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTemplateApi
  .describeAssessmentTemplates({
    xAmzTarget: XAmzTargetDescribeAssessmentTemplates.InspectorServiceDescribeAssessmentTemplates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeAssessmentTemplates](src/models/xamz-target-describe-assessment-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTemplateApi.describeAssessmentTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTemplateApi.DescribeAssessmentTemplatesError](src/resources/assessment-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTemplateApi.describeAssessmentTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTemplateApi.DescribeAssessmentTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentTemplates(request: AssessmentTemplateApi.ListAssessmentTemplatesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, AssessmentTemplateApi.ListAssessmentTemplatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the assessment templates that correspond to the assessment targets that are specified by the ARNs of the assessment targets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.assessmentTemplateApi.listAssessmentTemplates({
    xAmzTarget: XAmzTargetListAssessmentTemplates.InspectorServiceListAssessmentTemplates,
  });
} catch (err) {
  // TODO: Handle 'err' of type AssessmentTemplateApi.ListAssessmentTemplatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assessmentTemplateApi
  .listAssessmentTemplates({
    xAmzTarget: XAmzTargetListAssessmentTemplates.InspectorServiceListAssessmentTemplates,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssessmentTemplates](src/models/xamz-target-list-assessment-templates.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assessmentTemplateApi.listAssessmentTemplates(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[AssessmentTemplateApi.ListAssessmentTemplatesError](src/resources/assessment-template-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assessmentTemplateApi.listAssessmentTemplates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, AssessmentTemplateApi.ListAssessmentTemplatesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Cis

> Source: [Cis](src/resources/cis.ts)

<details>
<summary><code>createCisScanConfiguration(request?: Cis.CreateCisScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CreateCisScanConfigurationResponse, Cis.CreateCisScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a CIS scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.createCisScanConfiguration({
    body: {
      scanName: "sample",
      securityLevel: SecurityLevelVariantLenxao.Level1,
      schedule: { daily: { startTime: { timeOfDay: "12:34", timezone: "UTC" } } },
      targets: { accountIds: ["SELF"], targetResourceTags: { key: ["value"] } },
    },
  });
  // TODO: Handle 'response' of type CreateCisScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.CreateCisScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .createCisScanConfiguration({
    body: {
      scanName: "sample",
      securityLevel: SecurityLevelVariantLenxao.Level1,
      schedule: { daily: { startTime: { timeOfDay: "12:34", timezone: "UTC" } } },
      targets: { accountIds: ["SELF"], targetResourceTags: { key: ["value"] } },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCisScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanConfigurationCreateRequest](src/models/cis-scan-configuration-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.createCisScanConfiguration(request)`

- **OnSuccess**: <code>[CreateCisScanConfigurationResponse](src/models/create-cis-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Cis.CreateCisScanConfigurationError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.createCisScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCisScanConfigurationResponse, Cis.CreateCisScanConfigurationError&gt;</code>, with `result.value` of type <code>[CreateCisScanConfigurationResponse](src/models/create-cis-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCisScanConfiguration(request?: Cis.DeleteCisScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DeleteCisScanConfigurationResponse, Cis.DeleteCisScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a CIS scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.deleteCisScanConfiguration({
    body: {
      scanConfigurationArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-configuration/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  });
  // TODO: Handle 'response' of type DeleteCisScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.DeleteCisScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .deleteCisScanConfiguration({
    body: {
      scanConfigurationArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-configuration/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCisScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DeleteCisScanConfigurationResponse](src/models/delete-cis-scan-configuration-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.deleteCisScanConfiguration(request)`

- **OnSuccess**: <code>[DeleteCisScanConfigurationResponse](src/models/delete-cis-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Cis.DeleteCisScanConfigurationError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.deleteCisScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCisScanConfigurationResponse, Cis.DeleteCisScanConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteCisScanConfigurationResponse](src/models/delete-cis-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCisScanReport(request?: Cis.GetCisScanReportRequest, options?: RequestOptions): ApiPromise&lt;GetCisScanReportResponse, Cis.GetCisScanReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a CIS scan report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.getCisScanReport({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
      reportFormat: ReportFormat.Pdf,
    },
  });
  // TODO: Handle 'response' of type GetCisScanReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.GetCisScanReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .getCisScanReport({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
      reportFormat: ReportFormat.Pdf,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCisScanReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanReportGetRequest](src/models/cis-scan-report-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.getCisScanReport(request)`

- **OnSuccess**: <code>[GetCisScanReportResponse](src/models/get-cis-scan-report-response.ts)</code>
- **OnError**: throws <code>[Cis.GetCisScanReportError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.getCisScanReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCisScanReportResponse, Cis.GetCisScanReportError&gt;</code>, with `result.value` of type <code>[GetCisScanReportResponse](src/models/get-cis-scan-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCisScanResultDetails(request?: Cis.GetCisScanResultDetailsRequest, options?: RequestOptions): ApiPromise&lt;GetCisScanResultDetailsResponse, Cis.GetCisScanResultDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves CIS scan result details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.getCisScanResultDetails({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
      targetResourceId: "i-12341234",
      accountId: "123412341234",
    },
  });
  // TODO: Handle 'response' of type GetCisScanResultDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.GetCisScanResultDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .getCisScanResultDetails({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
      targetResourceId: "i-12341234",
      accountId: "123412341234",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCisScanResultDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanResultDetailsGetRequest](src/models/cis-scan-result-details-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.getCisScanResultDetails(request)`

- **OnSuccess**: <code>[GetCisScanResultDetailsResponse](src/models/get-cis-scan-result-details-response.ts)</code>
- **OnError**: throws <code>[Cis.GetCisScanResultDetailsError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.getCisScanResultDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCisScanResultDetailsResponse, Cis.GetCisScanResultDetailsError&gt;</code>, with `result.value` of type <code>[GetCisScanResultDetailsResponse](src/models/get-cis-scan-result-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCisScanConfigurations(request?: Cis.ListCisScanConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListCisScanConfigurationsResponse, Cis.ListCisScanConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists CIS scan configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.listCisScanConfigurations({ body: {} });
  // TODO: Handle 'response' of type ListCisScanConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.ListCisScanConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis.listCisScanConfigurations({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCisScanConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanConfigurationListRequest](src/models/cis-scan-configuration-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.listCisScanConfigurations(request)`

- **OnSuccess**: <code>[ListCisScanConfigurationsResponse](src/models/list-cis-scan-configurations-response.ts)</code>
- **OnError**: throws <code>[Cis.ListCisScanConfigurationsError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.listCisScanConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCisScanConfigurationsResponse, Cis.ListCisScanConfigurationsError&gt;</code>, with `result.value` of type <code>[ListCisScanConfigurationsResponse](src/models/list-cis-scan-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCisScanResultsAggregatedByChecks(request?: Cis.ListCisScanResultsAggregatedByChecksRequest, options?: RequestOptions): ApiPromise&lt;ListCisScanResultsAggregatedByChecksResponse, Cis.ListCisScanResultsAggregatedByChecksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists scan results aggregated by checks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.listCisScanResultsAggregatedByChecks({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  });
  // TODO: Handle 'response' of type ListCisScanResultsAggregatedByChecksResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.ListCisScanResultsAggregatedByChecksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .listCisScanResultsAggregatedByChecks({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCisScanResultsAggregatedByChecksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanResultCheckListRequest](src/models/cis-scan-result-check-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.listCisScanResultsAggregatedByChecks(request)`

- **OnSuccess**: <code>[ListCisScanResultsAggregatedByChecksResponse](src/models/list-cis-scan-results-aggregated-by-checks-response.ts)</code>
- **OnError**: throws <code>[Cis.ListCisScanResultsAggregatedByChecksError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.listCisScanResultsAggregatedByChecks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCisScanResultsAggregatedByChecksResponse, Cis.ListCisScanResultsAggregatedByChecksError&gt;</code>, with `result.value` of type <code>[ListCisScanResultsAggregatedByChecksResponse](src/models/list-cis-scan-results-aggregated-by-checks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCisScanResultsAggregatedByTargetResource(request?: Cis.ListCisScanResultsAggregatedByTargetResourceRequest, options?: RequestOptions): ApiPromise&lt;ListCisScanResultsAggregatedByTargetResourceResponse, Cis.ListCisScanResultsAggregatedByTargetResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists scan results aggregated by a target resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.listCisScanResultsAggregatedByTargetResource({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  });
  // TODO: Handle 'response' of type ListCisScanResultsAggregatedByTargetResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.ListCisScanResultsAggregatedByTargetResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .listCisScanResultsAggregatedByTargetResource({
    body: {
      scanArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-scan/624b746d-e080-44ae-8c1d-48e653365a38",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCisScanResultsAggregatedByTargetResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanResultResourceListRequest](src/models/cis-scan-result-resource-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.listCisScanResultsAggregatedByTargetResource(request)`

- **OnSuccess**: <code>[ListCisScanResultsAggregatedByTargetResourceResponse](src/models/list-cis-scan-results-aggregated-by-target-resource-response.ts)</code>
- **OnError**: throws <code>[Cis.ListCisScanResultsAggregatedByTargetResourceError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.listCisScanResultsAggregatedByTargetResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCisScanResultsAggregatedByTargetResourceResponse, Cis.ListCisScanResultsAggregatedByTargetResourceError&gt;</code>, with `result.value` of type <code>[ListCisScanResultsAggregatedByTargetResourceResponse](src/models/list-cis-scan-results-aggregated-by-target-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCisScans(request?: Cis.ListCisScansRequest, options?: RequestOptions): ApiPromise&lt;ListCisScansResponse, Cis.ListCisScansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a CIS scan list.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.listCisScans({ body: {} });
  // TODO: Handle 'response' of type ListCisScansResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.ListCisScansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis.listCisScans({ body: {} }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCisScansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanListRequest](src/models/cis-scan-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.listCisScans(request)`

- **OnSuccess**: <code>[ListCisScansResponse](src/models/list-cis-scans-response.ts)</code>
- **OnError**: throws <code>[Cis.ListCisScansError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.listCisScans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCisScansResponse, Cis.ListCisScansError&gt;</code>, with `result.value` of type <code>[ListCisScansResponse](src/models/list-cis-scans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCisScanConfiguration(request?: Cis.UpdateCisScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateCisScanConfigurationResponse, Cis.UpdateCisScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a CIS scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cis.updateCisScanConfiguration({
    body: {
      scanConfigurationArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-configuration/624b746d-e080-44ae-8c1d-48e653365a38",
      scanName: "sample_new",
      securityLevel: SecurityLevelVariantLenxao.Level2,
      schedule: { daily: { startTime: { timeOfDay: "12:56", timezone: "UTC" } } },
      targets: { accountIds: ["SELF"], targetResourceTags: { key2: ["value2"] } },
    },
  });
  // TODO: Handle 'response' of type UpdateCisScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Cis.UpdateCisScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cis
  .updateCisScanConfiguration({
    body: {
      scanConfigurationArn:
        "arn:aws:inspector2:us-east-1:123412341234:owner/123412341234/cis-configuration/624b746d-e080-44ae-8c1d-48e653365a38",
      scanName: "sample_new",
      securityLevel: SecurityLevelVariantLenxao.Level2,
      schedule: { daily: { startTime: { timeOfDay: "12:56", timezone: "UTC" } } },
      targets: { accountIds: ["SELF"], targetResourceTags: { key2: ["value2"] } },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCisScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CisScanConfigurationUpdateRequest](src/models/cis-scan-configuration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cis.updateCisScanConfiguration(request)`

- **OnSuccess**: <code>[UpdateCisScanConfigurationResponse](src/models/update-cis-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Cis.UpdateCisScanConfigurationError](src/resources/cis.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cis.updateCisScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCisScanConfigurationResponse, Cis.UpdateCisScanConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateCisScanConfigurationResponse](src/models/update-cis-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Cissession

> Source: [Cissession](src/resources/cissession.ts)

<details>
<summary><code>sendCisSessionHealth(request?: Cissession.SendCisSessionHealthRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Cissession.SendCisSessionHealthError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a CIS session health. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cissession.sendCisSessionHealth({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Cissession.SendCisSessionHealthError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cissession
  .sendCisSessionHealth({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CissessionHealthSendRequest](src/models/cissession-health-send-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cissession.sendCisSessionHealth(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Cissession.SendCisSessionHealthError](src/resources/cissession.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cissession.sendCisSessionHealth(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Cissession.SendCisSessionHealthError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>sendCisSessionTelemetry(request?: Cissession.SendCisSessionTelemetryRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Cissession.SendCisSessionTelemetryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a CIS session telemetry. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cissession.sendCisSessionTelemetry();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Cissession.SendCisSessionTelemetryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cissession.sendCisSessionTelemetry().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CissessionTelemetrySendRequest](src/models/cissession-telemetry-send-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cissession.sendCisSessionTelemetry(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Cissession.SendCisSessionTelemetryError](src/resources/cissession.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cissession.sendCisSessionTelemetry(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Cissession.SendCisSessionTelemetryError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCisSession(request?: Cissession.StartCisSessionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Cissession.StartCisSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to start a CIS scan session for the scan ID supplied by the service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cissession.startCisSession({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      message: { sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31" },
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Cissession.StartCisSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cissession
  .startCisSession({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      message: { sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CissessionStartRequest](src/models/cissession-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cissession.startCisSession(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Cissession.StartCisSessionError](src/resources/cissession.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cissession.startCisSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Cissession.StartCisSessionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>stopCisSession(request?: Cissession.StopCisSessionRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Cissession.StopCisSessionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Stops a CIS session. This API is used by the Amazon Inspector SSM plugin to communicate with the Amazon Inspector service. The Amazon Inspector SSM plugin calls this API to stop a CIS scan session for the scan ID supplied by the service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cissession.stopCisSession({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31",
      message: {
        status: StatusStopCisSessionMessage.Failed,
        reason: "Failure Reason",
        progress: {
          totalChecks: 10,
          successfulChecks: 5,
          failedChecks: 0,
          notEvaluatedChecks: 2,
          unknownChecks: 0,
          notApplicableChecks: 0,
          informationalChecks: 1,
          errorChecks: 1,
        },
        computePlatform: { vendor: "canonical", product: "ubuntu", version: "20.04" },
        benchmarkVersion: "2.0.0",
        benchmarkProfile: "xccdf_org.cisecurity.benchmarks_profile_Level_1",
      },
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Cissession.StopCisSessionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cissession
  .stopCisSession({
    body: {
      scanJobId: "624b746d-e080-44ae-8c1d-48e653365a38",
      sessionToken: "624b746d-e080-44ae-8c1d-48e653365a31",
      message: {
        status: StatusStopCisSessionMessage.Failed,
        reason: "Failure Reason",
        progress: {
          totalChecks: 10,
          successfulChecks: 5,
          failedChecks: 0,
          notEvaluatedChecks: 2,
          unknownChecks: 0,
          notApplicableChecks: 0,
          informationalChecks: 1,
          errorChecks: 1,
        },
        computePlatform: { vendor: "canonical", product: "ubuntu", version: "20.04" },
        benchmarkVersion: "2.0.0",
        benchmarkProfile: "xccdf_org.cisecurity.benchmarks_profile_Level_1",
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CissessionStopRequest](src/models/cissession-stop-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cissession.stopCisSession(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Cissession.StopCisSessionError](src/resources/cissession.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cissession.stopCisSession(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Cissession.StopCisSessionError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Codesecurity

> Source: [Codesecurity](src/resources/codesecurity.ts)

<details>
<summary><code>batchAssociateCodeSecurityScanConfiguration(request?: Codesecurity.BatchAssociateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;BatchAssociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchAssociateCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates multiple code repositories with an Amazon Inspector code security scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.batchAssociateCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type BatchAssociateCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.BatchAssociateCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.batchAssociateCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationBatchAssociateRequest](src/models/codesecurity-scan-configuration-batch-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.batchAssociateCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[BatchAssociateCodeSecurityScanConfigurationResponse](src/models/batch-associate-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.BatchAssociateCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.batchAssociateCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchAssociateCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[BatchAssociateCodeSecurityScanConfigurationResponse](src/models/batch-associate-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateCodeSecurityScanConfiguration(request?: Codesecurity.BatchDisassociateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;BatchDisassociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates multiple code repositories from an Amazon Inspector code security scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.batchDisassociateCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type BatchDisassociateCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.batchDisassociateCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationBatchDisassociateRequest](src/models/codesecurity-scan-configuration-batch-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.batchDisassociateCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[BatchDisassociateCodeSecurityScanConfigurationResponse](src/models/batch-disassociate-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.batchDisassociateCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateCodeSecurityScanConfigurationResponse, Codesecurity.BatchDisassociateCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[BatchDisassociateCodeSecurityScanConfigurationResponse](src/models/batch-disassociate-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCodeSecurityIntegration(request?: Codesecurity.CreateCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise&lt;CreateCodeSecurityIntegrationResponse, Codesecurity.CreateCodeSecurityIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a code security integration with a source code repository provider. After calling the CreateCodeSecurityIntegration operation, you complete authentication and authorization with your provider. Next you call the UpdateCodeSecurityIntegration operation to provide the details to complete the integration setup

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.createCodeSecurityIntegration();
  // TODO: Handle 'response' of type CreateCodeSecurityIntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.CreateCodeSecurityIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.createCodeSecurityIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCodeSecurityIntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityIntegrationCreateRequest](src/models/codesecurity-integration-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.createCodeSecurityIntegration(request)`

- **OnSuccess**: <code>[CreateCodeSecurityIntegrationResponse](src/models/create-code-security-integration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.CreateCodeSecurityIntegrationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.createCodeSecurityIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCodeSecurityIntegrationResponse, Codesecurity.CreateCodeSecurityIntegrationError&gt;</code>, with `result.value` of type <code>[CreateCodeSecurityIntegrationResponse](src/models/create-code-security-integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createCodeSecurityScanConfiguration(request?: Codesecurity.CreateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;CreateCodeSecurityScanConfigurationResponse, Codesecurity.CreateCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a scan configuration for code security scanning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.createCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type CreateCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.CreateCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.createCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationCreateRequest](src/models/codesecurity-scan-configuration-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.createCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[CreateCodeSecurityScanConfigurationResponse](src/models/create-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.CreateCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.createCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateCodeSecurityScanConfigurationResponse, Codesecurity.CreateCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[CreateCodeSecurityScanConfigurationResponse](src/models/create-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCodeSecurityIntegration(request?: Codesecurity.DeleteCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise&lt;DeleteCodeSecurityIntegrationResponse, Codesecurity.DeleteCodeSecurityIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a code security integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.deleteCodeSecurityIntegration();
  // TODO: Handle 'response' of type DeleteCodeSecurityIntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.DeleteCodeSecurityIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.deleteCodeSecurityIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCodeSecurityIntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityIntegrationDeleteRequest](src/models/codesecurity-integration-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.deleteCodeSecurityIntegration(request)`

- **OnSuccess**: <code>[DeleteCodeSecurityIntegrationResponse](src/models/delete-code-security-integration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.DeleteCodeSecurityIntegrationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.deleteCodeSecurityIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCodeSecurityIntegrationResponse, Codesecurity.DeleteCodeSecurityIntegrationError&gt;</code>, with `result.value` of type <code>[DeleteCodeSecurityIntegrationResponse](src/models/delete-code-security-integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteCodeSecurityScanConfiguration(request?: Codesecurity.DeleteCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DeleteCodeSecurityScanConfigurationResponse, Codesecurity.DeleteCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a code security scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.deleteCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type DeleteCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.DeleteCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.deleteCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationDeleteRequest](src/models/codesecurity-scan-configuration-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.deleteCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[DeleteCodeSecurityScanConfigurationResponse](src/models/delete-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.DeleteCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.deleteCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteCodeSecurityScanConfigurationResponse, Codesecurity.DeleteCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[DeleteCodeSecurityScanConfigurationResponse](src/models/delete-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCodeSecurityIntegration(request?: Codesecurity.GetCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise&lt;GetCodeSecurityIntegrationResponse, Codesecurity.GetCodeSecurityIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a code security integration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.getCodeSecurityIntegration();
  // TODO: Handle 'response' of type GetCodeSecurityIntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.GetCodeSecurityIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.getCodeSecurityIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCodeSecurityIntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityIntegrationGetRequest](src/models/codesecurity-integration-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.getCodeSecurityIntegration(request)`

- **OnSuccess**: <code>[GetCodeSecurityIntegrationResponse](src/models/get-code-security-integration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.GetCodeSecurityIntegrationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.getCodeSecurityIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCodeSecurityIntegrationResponse, Codesecurity.GetCodeSecurityIntegrationError&gt;</code>, with `result.value` of type <code>[GetCodeSecurityIntegrationResponse](src/models/get-code-security-integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCodeSecurityScan(request?: Codesecurity.GetCodeSecurityScanRequest, options?: RequestOptions): ApiPromise&lt;GetCodeSecurityScanResponse, Codesecurity.GetCodeSecurityScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a specific code security scan.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.getCodeSecurityScan();
  // TODO: Handle 'response' of type GetCodeSecurityScanResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.GetCodeSecurityScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.getCodeSecurityScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCodeSecurityScanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanGetRequest](src/models/codesecurity-scan-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.getCodeSecurityScan(request)`

- **OnSuccess**: <code>[GetCodeSecurityScanResponse](src/models/get-code-security-scan-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.GetCodeSecurityScanError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.getCodeSecurityScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCodeSecurityScanResponse, Codesecurity.GetCodeSecurityScanError&gt;</code>, with `result.value` of type <code>[GetCodeSecurityScanResponse](src/models/get-code-security-scan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCodeSecurityScanConfiguration(request?: Codesecurity.GetCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetCodeSecurityScanConfigurationResponse, Codesecurity.GetCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a code security scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.getCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type GetCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.GetCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.getCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationGetRequest](src/models/codesecurity-scan-configuration-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.getCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[GetCodeSecurityScanConfigurationResponse](src/models/get-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.GetCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.getCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCodeSecurityScanConfigurationResponse, Codesecurity.GetCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[GetCodeSecurityScanConfigurationResponse](src/models/get-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCodeSecurityIntegrations(request?: Codesecurity.ListCodeSecurityIntegrationsRequest, options?: RequestOptions): ApiPromise&lt;ListCodeSecurityIntegrationsResponse, Codesecurity.ListCodeSecurityIntegrationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all code security integrations in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.listCodeSecurityIntegrations();
  // TODO: Handle 'response' of type ListCodeSecurityIntegrationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.ListCodeSecurityIntegrationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.listCodeSecurityIntegrations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCodeSecurityIntegrationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.listCodeSecurityIntegrations(request)`

- **OnSuccess**: <code>[ListCodeSecurityIntegrationsResponse](src/models/list-code-security-integrations-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.ListCodeSecurityIntegrationsError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.listCodeSecurityIntegrations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCodeSecurityIntegrationsResponse, Codesecurity.ListCodeSecurityIntegrationsError&gt;</code>, with `result.value` of type <code>[ListCodeSecurityIntegrationsResponse](src/models/list-code-security-integrations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCodeSecurityScanConfigurationAssociations(request?: Codesecurity.ListCodeSecurityScanConfigurationAssociationsRequest, options?: RequestOptions): ApiPromise&lt;ListCodeSecurityScanConfigurationAssociationsResponse, Codesecurity.ListCodeSecurityScanConfigurationAssociationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the associations between code repositories and Amazon Inspector code security scan configurations.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.listCodeSecurityScanConfigurationAssociations();
  // TODO: Handle 'response' of type ListCodeSecurityScanConfigurationAssociationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.ListCodeSecurityScanConfigurationAssociationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.listCodeSecurityScanConfigurationAssociations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCodeSecurityScanConfigurationAssociationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request to a list action. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in the response. If your request would return more than the maximum the response will return a nextToken value, use this value when you call the action again to get the remaining results. |
| <code>body?</code> | <code>[CodesecurityScanConfigurationAssociationsListRequest](src/models/codesecurity-scan-configuration-associations-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.listCodeSecurityScanConfigurationAssociations(request)`

- **OnSuccess**: <code>[ListCodeSecurityScanConfigurationAssociationsResponse](src/models/list-code-security-scan-configuration-associations-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.ListCodeSecurityScanConfigurationAssociationsError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.listCodeSecurityScanConfigurationAssociations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCodeSecurityScanConfigurationAssociationsResponse, Codesecurity.ListCodeSecurityScanConfigurationAssociationsError&gt;</code>, with `result.value` of type <code>[ListCodeSecurityScanConfigurationAssociationsResponse](src/models/list-code-security-scan-configuration-associations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCodeSecurityScanConfigurations(request?: Codesecurity.ListCodeSecurityScanConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListCodeSecurityScanConfigurationsResponse, Codesecurity.ListCodeSecurityScanConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all code security scan configurations in your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.listCodeSecurityScanConfigurations();
  // TODO: Handle 'response' of type ListCodeSecurityScanConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.ListCodeSecurityScanConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.listCodeSecurityScanConfigurations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCodeSecurityScanConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | A token to use for paginating results that are returned in the response. Set the value of this parameter to null for the first request. For subsequent calls, use the NextToken value returned from the previous request to continue listing results after the first page. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single call. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.listCodeSecurityScanConfigurations(request)`

- **OnSuccess**: <code>[ListCodeSecurityScanConfigurationsResponse](src/models/list-code-security-scan-configurations-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.ListCodeSecurityScanConfigurationsError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.listCodeSecurityScanConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCodeSecurityScanConfigurationsResponse, Codesecurity.ListCodeSecurityScanConfigurationsError&gt;</code>, with `result.value` of type <code>[ListCodeSecurityScanConfigurationsResponse](src/models/list-code-security-scan-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startCodeSecurityScan(request?: Codesecurity.StartCodeSecurityScanRequest, options?: RequestOptions): ApiPromise&lt;StartCodeSecurityScanResponse, Codesecurity.StartCodeSecurityScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Initiates a code security scan on a specified repository.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.startCodeSecurityScan();
  // TODO: Handle 'response' of type StartCodeSecurityScanResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.StartCodeSecurityScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.startCodeSecurityScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartCodeSecurityScanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanStartRequest](src/models/codesecurity-scan-start-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.startCodeSecurityScan(request)`

- **OnSuccess**: <code>[StartCodeSecurityScanResponse](src/models/start-code-security-scan-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.StartCodeSecurityScanError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.startCodeSecurityScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartCodeSecurityScanResponse, Codesecurity.StartCodeSecurityScanError&gt;</code>, with `result.value` of type <code>[StartCodeSecurityScanResponse](src/models/start-code-security-scan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCodeSecurityIntegration(request?: Codesecurity.UpdateCodeSecurityIntegrationRequest, options?: RequestOptions): ApiPromise&lt;UpdateCodeSecurityIntegrationResponse, Codesecurity.UpdateCodeSecurityIntegrationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing code security integration. After calling the CreateCodeSecurityIntegration operation, you complete authentication and authorization with your provider. Next you call the UpdateCodeSecurityIntegration operation to provide the details to complete the integration setup

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.updateCodeSecurityIntegration();
  // TODO: Handle 'response' of type UpdateCodeSecurityIntegrationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.UpdateCodeSecurityIntegrationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.updateCodeSecurityIntegration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCodeSecurityIntegrationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityIntegrationUpdateRequest](src/models/codesecurity-integration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.updateCodeSecurityIntegration(request)`

- **OnSuccess**: <code>[UpdateCodeSecurityIntegrationResponse](src/models/update-code-security-integration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.UpdateCodeSecurityIntegrationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.updateCodeSecurityIntegration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCodeSecurityIntegrationResponse, Codesecurity.UpdateCodeSecurityIntegrationError&gt;</code>, with `result.value` of type <code>[UpdateCodeSecurityIntegrationResponse](src/models/update-code-security-integration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateCodeSecurityScanConfiguration(request?: Codesecurity.UpdateCodeSecurityScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateCodeSecurityScanConfigurationResponse, Codesecurity.UpdateCodeSecurityScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing code security scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesecurity.updateCodeSecurityScanConfiguration();
  // TODO: Handle 'response' of type UpdateCodeSecurityScanConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesecurity.UpdateCodeSecurityScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesecurity.updateCodeSecurityScanConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateCodeSecurityScanConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesecurityScanConfigurationUpdateRequest](src/models/codesecurity-scan-configuration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesecurity.updateCodeSecurityScanConfiguration(request)`

- **OnSuccess**: <code>[UpdateCodeSecurityScanConfigurationResponse](src/models/update-code-security-scan-configuration-response.ts)</code>
- **OnError**: throws <code>[Codesecurity.UpdateCodeSecurityScanConfigurationError](src/resources/codesecurity.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesecurity.updateCodeSecurityScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateCodeSecurityScanConfigurationResponse, Codesecurity.UpdateCodeSecurityScanConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateCodeSecurityScanConfigurationResponse](src/models/update-code-security-scan-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Codesnippet

> Source: [Codesnippet](src/resources/codesnippet.ts)

<details>
<summary><code>batchGetCodeSnippet(request?: Codesnippet.BatchGetCodeSnippetRequest, options?: RequestOptions): ApiPromise&lt;BatchGetCodeSnippetResponse, Codesnippet.BatchGetCodeSnippetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves code snippets from findings that Amazon Inspector detected code vulnerabilities in.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.codesnippet.batchGetCodeSnippet();
  // TODO: Handle 'response' of type BatchGetCodeSnippetResponse
} catch (err) {
  // TODO: Handle 'err' of type Codesnippet.BatchGetCodeSnippetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.codesnippet.batchGetCodeSnippet().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetCodeSnippetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CodesnippetBatchgetRequest](src/models/codesnippet-batchget-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.codesnippet.batchGetCodeSnippet(request)`

- **OnSuccess**: <code>[BatchGetCodeSnippetResponse](src/models/batch-get-code-snippet-response.ts)</code>
- **OnError**: throws <code>[Codesnippet.BatchGetCodeSnippetError](src/resources/codesnippet.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.codesnippet.batchGetCodeSnippet(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetCodeSnippetResponse, Codesnippet.BatchGetCodeSnippetError&gt;</code>, with `result.value` of type <code>[BatchGetCodeSnippetResponse](src/models/batch-get-code-snippet-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Configuration

> Source: [Configuration](src/resources/configuration.ts)

<details>
<summary><code>getConfiguration(request?: Configuration.GetConfigurationRequest, options?: RequestOptions): ApiPromise&lt;GetConfigurationResponse, Configuration.GetConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves setting configurations for Amazon Inspector scans. If you specify an accountId, this operation returns the scan configuration for that member account. You must be the delegated administrator for the specified member account. If you do not specify an accountId, this operation returns your own scan configuration.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.getConfiguration();
  // TODO: Handle 'response' of type GetConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.GetConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.getConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigurationGetRequest](src/models/configuration-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.getConfiguration(request)`

- **OnSuccess**: <code>[GetConfigurationResponse](src/models/get-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.GetConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.getConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetConfigurationResponse, Configuration.GetConfigurationError&gt;</code>, with `result.value` of type <code>[GetConfigurationResponse](src/models/get-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConfiguration(request?: Configuration.UpdateConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Configuration.UpdateConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the scan configuration for your Amazon Inspector account. If you don't specify an accountId, this operation updates the delegated administrator's configuration and propagates it to member accounts that have not been individually configured. If you specify an accountId, this operation updates that member account's configuration. Only the delegated administrator can specify an accountId; member accounts cannot call this operation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.updateConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Configuration.UpdateConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.updateConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigurationUpdateRequest](src/models/configuration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.updateConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Configuration.UpdateConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.updateConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Configuration.UpdateConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ConnectorApi

> Source: [ConnectorApi](src/resources/connector-api.ts)

<details>
<summary><code>createConnector(request?: ConnectorApi.CreateConnectorRequest, options?: RequestOptions): ApiPromise&lt;CreateConnectorResponse, ConnectorApi.CreateConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a connector that links an external cloud provider to Amazon Inspector for vulnerability scanning.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectorApi.createConnector({
    body: {
      name: "my-azure-connector",
      description: "Azure subscription scanner",
      providerDetail: {
        azure: {
          awsConfigConnectorArn:
            "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
          scopeConfiguration: {
            vmScanning: {
              scopeType: ScopeType.Subscription,
              scopeValues: ["552802f5-1492-4184-bbae-7291c9939b16"],
            },
          },
          azureRegions: ["eastus"],
          autoInstallVmScanner: true,
        },
      },
      tags: { env: "prod", owner: "security-team" },
    },
  });
  // TODO: Handle 'response' of type CreateConnectorResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.CreateConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .createConnector({
    body: {
      name: "my-azure-connector",
      description: "Azure subscription scanner",
      providerDetail: {
        azure: {
          awsConfigConnectorArn:
            "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
          scopeConfiguration: {
            vmScanning: {
              scopeType: ScopeType.Subscription,
              scopeValues: ["552802f5-1492-4184-bbae-7291c9939b16"],
            },
          },
          azureRegions: ["eastus"],
          autoInstallVmScanner: true,
        },
      },
      tags: { env: "prod", owner: "security-team" },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateConnectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorCreateRequest](src/models/connector-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.createConnector(request)`

- **OnSuccess**: <code>[CreateConnectorResponse](src/models/create-connector-response.ts)</code>
- **OnError**: throws <code>[ConnectorApi.CreateConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.createConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateConnectorResponse, ConnectorApi.CreateConnectorError&gt;</code>, with `result.value` of type <code>[CreateConnectorResponse](src/models/create-connector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteConnector(request?: ConnectorApi.DeleteConnectorRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, ConnectorApi.DeleteConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a connector from your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectorApi.deleteConnector({
    body: {
      connectorArn:
        "arn:aws:inspector2:us-east-1:123456789012:connector/6ccf8549-b52b-57ca-bf52-a2266da3c53a",
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.DeleteConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .deleteConnector({
    body: {
      connectorArn:
        "arn:aws:inspector2:us-east-1:123456789012:connector/6ccf8549-b52b-57ca-bf52-a2266da3c53a",
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorDeleteRequest](src/models/connector-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.deleteConnector(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[ConnectorApi.DeleteConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.deleteConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, ConnectorApi.DeleteConnectorError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectors(request?: ConnectorApi.ListConnectorsRequest, options?: RequestOptions): ApiPromise&lt;ListConnectorsResponse, ConnectorApi.ListConnectorsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists connectors in your account. Results are paginated. Use the nextToken parameter to retrieve the next page of results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectorApi.listConnectors({
    body: {
      maxResults: 10,
      filterCriteria: {
        connectorType: [{ value: ValueInspector2ConnectorApi.CustomerManaged }],
        provider: [{}],
      },
    },
  });
  // TODO: Handle 'response' of type ListConnectorsResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.ListConnectorsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .listConnectors({
    body: {
      maxResults: 10,
      filterCriteria: {
        connectorType: [{ value: ValueInspector2ConnectorApi.CustomerManaged }],
        provider: [{}],
      },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorListRequest](src/models/connector-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.listConnectors(request)`

- **OnSuccess**: <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: throws <code>[ConnectorApi.ListConnectorsError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.listConnectors(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorsResponse, ConnectorApi.ListConnectorsError&gt;</code>, with `result.value` of type <code>[ListConnectorsResponse](src/models/list-connectors-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnector(request?: ConnectorApi.UpdateConnectorRequest, options?: RequestOptions): ApiPromise&lt;UpdateConnectorResponse, ConnectorApi.UpdateConnectorError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the description or provider-specific configuration details of an existing connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.connectorApi.updateConnector({
    body: {
      connectorArn:
        "arn:aws:inspector2:us-east-1:123456789012:connector/6ccf8549-b52b-57ca-bf52-a2266da3c53a",
      providerDetail: { azure: { azureRegions: ["eastus", "westus"] } },
    },
  });
  // TODO: Handle 'response' of type UpdateConnectorResponse
} catch (err) {
  // TODO: Handle 'err' of type ConnectorApi.UpdateConnectorError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.connectorApi
  .updateConnector({
    body: {
      connectorArn:
        "arn:aws:inspector2:us-east-1:123456789012:connector/6ccf8549-b52b-57ca-bf52-a2266da3c53a",
      providerDetail: { azure: { azureRegions: ["eastus", "westus"] } },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateConnectorResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorUpdateRequest](src/models/connector-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.connectorApi.updateConnector(request)`

- **OnSuccess**: <code>[UpdateConnectorResponse](src/models/update-connector-response.ts)</code>
- **OnError**: throws <code>[ConnectorApi.UpdateConnectorError](src/resources/connector-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.connectorApi.updateConnector(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateConnectorResponse, ConnectorApi.UpdateConnectorError&gt;</code>, with `result.value` of type <code>[UpdateConnectorResponse](src/models/update-connector-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Coverage

> Source: [Coverage](src/resources/coverage.ts)

<details>
<summary><code>listCoverage(request?: Coverage.ListCoverageRequest, options?: RequestOptions): ApiPromise&lt;ListCoverageResponse, Coverage.ListCoverageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists coverage details for your environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coverage.listCoverage();
  // TODO: Handle 'response' of type ListCoverageResponse
} catch (err) {
  // TODO: Handle 'err' of type Coverage.ListCoverageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coverage.listCoverage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoverageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CoverageListRequest](src/models/coverage-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coverage.listCoverage(request)`

- **OnSuccess**: <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: throws <code>[Coverage.ListCoverageError](src/resources/coverage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coverage.listCoverage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoverageResponse, Coverage.ListCoverageError&gt;</code>, with `result.value` of type <code>[ListCoverageResponse](src/models/list-coverage-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCoverageStatistics(request?: Coverage.ListCoverageStatisticsRequest, options?: RequestOptions): ApiPromise&lt;ListCoverageStatisticsResponse, Coverage.ListCoverageStatisticsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon Inspector coverage statistics for your environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.coverage.listCoverageStatistics();
  // TODO: Handle 'response' of type ListCoverageStatisticsResponse
} catch (err) {
  // TODO: Handle 'err' of type Coverage.ListCoverageStatisticsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.coverage.listCoverageStatistics().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCoverageStatisticsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[CoverageStatisticsListRequest](src/models/coverage-statistics-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.coverage.listCoverageStatistics(request)`

- **OnSuccess**: <code>[ListCoverageStatisticsResponse](src/models/list-coverage-statistics-response.ts)</code>
- **OnError**: throws <code>[Coverage.ListCoverageStatisticsError](src/resources/coverage.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.coverage.listCoverageStatistics(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCoverageStatisticsResponse, Coverage.ListCoverageStatisticsError&gt;</code>, with `result.value` of type <code>[ListCoverageStatisticsResponse](src/models/list-coverage-statistics-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Delegatedadminaccounts

> Source: [Delegatedadminaccounts](src/resources/delegatedadminaccounts.ts)

<details>
<summary><code>disableDelegatedAdminAccount(request?: Delegatedadminaccounts.DisableDelegatedAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;DisableDelegatedAdminAccountResponse, Delegatedadminaccounts.DisableDelegatedAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the Amazon Inspector delegated administrator for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegatedadminaccounts.disableDelegatedAdminAccount();
  // TODO: Handle 'response' of type DisableDelegatedAdminAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegatedadminaccounts.DisableDelegatedAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegatedadminaccounts.disableDelegatedAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisableDelegatedAdminAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DelegatedadminaccountsDisableRequest](src/models/delegatedadminaccounts-disable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegatedadminaccounts.disableDelegatedAdminAccount(request)`

- **OnSuccess**: <code>[DisableDelegatedAdminAccountResponse](src/models/disable-delegated-admin-account-response.ts)</code>
- **OnError**: throws <code>[Delegatedadminaccounts.DisableDelegatedAdminAccountError](src/resources/delegatedadminaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegatedadminaccounts.disableDelegatedAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisableDelegatedAdminAccountResponse, Delegatedadminaccounts.DisableDelegatedAdminAccountError&gt;</code>, with `result.value` of type <code>[DisableDelegatedAdminAccountResponse](src/models/disable-delegated-admin-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enableDelegatedAdminAccount(request?: Delegatedadminaccounts.EnableDelegatedAdminAccountRequest, options?: RequestOptions): ApiPromise&lt;EnableDelegatedAdminAccountResponse, Delegatedadminaccounts.EnableDelegatedAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the Amazon Inspector delegated administrator for your Organizations organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegatedadminaccounts.enableDelegatedAdminAccount();
  // TODO: Handle 'response' of type EnableDelegatedAdminAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegatedadminaccounts.EnableDelegatedAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegatedadminaccounts.enableDelegatedAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnableDelegatedAdminAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DelegatedadminaccountsEnableRequest](src/models/delegatedadminaccounts-enable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegatedadminaccounts.enableDelegatedAdminAccount(request)`

- **OnSuccess**: <code>[EnableDelegatedAdminAccountResponse](src/models/enable-delegated-admin-account-response.ts)</code>
- **OnError**: throws <code>[Delegatedadminaccounts.EnableDelegatedAdminAccountError](src/resources/delegatedadminaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegatedadminaccounts.enableDelegatedAdminAccount(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnableDelegatedAdminAccountResponse, Delegatedadminaccounts.EnableDelegatedAdminAccountError&gt;</code>, with `result.value` of type <code>[EnableDelegatedAdminAccountResponse](src/models/enable-delegated-admin-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getDelegatedAdminAccount(options?: RequestOptions): ApiPromise&lt;GetDelegatedAdminAccountResponse, Delegatedadminaccounts.GetDelegatedAdminAccountError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the Amazon Inspector delegated administrator for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegatedadminaccounts.getDelegatedAdminAccount();
  // TODO: Handle 'response' of type GetDelegatedAdminAccountResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegatedadminaccounts.GetDelegatedAdminAccountError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegatedadminaccounts.getDelegatedAdminAccount().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetDelegatedAdminAccountResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegatedadminaccounts.getDelegatedAdminAccount()`

- **OnSuccess**: <code>[GetDelegatedAdminAccountResponse](src/models/get-delegated-admin-account-response.ts)</code>
- **OnError**: throws <code>[Delegatedadminaccounts.GetDelegatedAdminAccountError](src/resources/delegatedadminaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegatedadminaccounts.getDelegatedAdminAccount().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetDelegatedAdminAccountResponse, Delegatedadminaccounts.GetDelegatedAdminAccountError&gt;</code>, with `result.value` of type <code>[GetDelegatedAdminAccountResponse](src/models/get-delegated-admin-account-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDelegatedAdminAccounts(request?: Delegatedadminaccounts.ListDelegatedAdminAccountsRequest, options?: RequestOptions): ApiPromise&lt;ListDelegatedAdminAccountsResponse, Delegatedadminaccounts.ListDelegatedAdminAccountsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists information about the Amazon Inspector delegated administrator of your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.delegatedadminaccounts.listDelegatedAdminAccounts();
  // TODO: Handle 'response' of type ListDelegatedAdminAccountsResponse
} catch (err) {
  // TODO: Handle 'err' of type Delegatedadminaccounts.ListDelegatedAdminAccountsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.delegatedadminaccounts.listDelegatedAdminAccounts().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDelegatedAdminAccountsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DelegatedadminaccountsListRequest](src/models/delegatedadminaccounts-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.delegatedadminaccounts.listDelegatedAdminAccounts(request)`

- **OnSuccess**: <code>[ListDelegatedAdminAccountsResponse](src/models/list-delegated-admin-accounts-response.ts)</code>
- **OnError**: throws <code>[Delegatedadminaccounts.ListDelegatedAdminAccountsError](src/resources/delegatedadminaccounts.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.delegatedadminaccounts.listDelegatedAdminAccounts(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDelegatedAdminAccountsResponse, Delegatedadminaccounts.ListDelegatedAdminAccountsError&gt;</code>, with `result.value` of type <code>[ListDelegatedAdminAccountsResponse](src/models/list-delegated-admin-accounts-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Disable

> Source: [Disable](src/resources/disable.ts)

<details>
<summary><code>disable(request?: Disable.DisableRequestParams, options?: RequestOptions): ApiPromise&lt;DisableResponse, Disable.DisableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables Amazon Inspector scans for one or more Amazon Web Services accounts. Disabling all scan types in an account disables the Amazon Inspector service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.disable.disable();
  // TODO: Handle 'response' of type DisableResponse
} catch (err) {
  // TODO: Handle 'err' of type Disable.DisableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.disable.disable().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisableResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisableRequest](src/models/disable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.disable.disable(request)`

- **OnSuccess**: <code>[DisableResponse](src/models/disable-response.ts)</code>
- **OnError**: throws <code>[Disable.DisableError](src/resources/disable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.disable.disable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisableResponse, Disable.DisableError&gt;</code>, with `result.value` of type <code>[DisableResponse](src/models/disable-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ec2Deepinspectionconfiguration

> Source: [Ec2Deepinspectionconfiguration](src/resources/ec2-deepinspectionconfiguration.ts)

<details>
<summary><code>getEc2DeepInspectionConfiguration(options?: RequestOptions): ApiPromise&lt;GetEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the activation status of Amazon Inspector deep inspection and custom paths associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ec2Deepinspectionconfiguration.getEc2DeepInspectionConfiguration();
  // TODO: Handle 'response' of type GetEc2DeepInspectionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ec2Deepinspectionconfiguration.getEc2DeepInspectionConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEc2DeepInspectionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ec2Deepinspectionconfiguration.getEc2DeepInspectionConfiguration()`

- **OnSuccess**: <code>[GetEc2DeepInspectionConfigurationResponse](src/models/get-ec2-deep-inspection-configuration-response.ts)</code>
- **OnError**: throws <code>[Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError](src/resources/ec2-deepinspectionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ec2Deepinspectionconfiguration.getEc2DeepInspectionConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.GetEc2DeepInspectionConfigurationError&gt;</code>, with `result.value` of type <code>[GetEc2DeepInspectionConfigurationResponse](src/models/get-ec2-deep-inspection-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEc2DeepInspectionConfiguration(request?: Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates, deactivates Amazon Inspector deep inspection, or updates custom paths for your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ec2Deepinspectionconfiguration.updateEc2DeepInspectionConfiguration();
  // TODO: Handle 'response' of type UpdateEc2DeepInspectionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ec2Deepinspectionconfiguration
  .updateEc2DeepInspectionConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateEc2DeepInspectionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Ec2DeepinspectionconfigurationUpdateRequest](src/models/ec2-deepinspectionconfiguration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ec2Deepinspectionconfiguration.updateEc2DeepInspectionConfiguration(request)`

- **OnSuccess**: <code>[UpdateEc2DeepInspectionConfigurationResponse](src/models/update-ec2-deep-inspection-configuration-response.ts)</code>
- **OnError**: throws <code>[Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError](src/resources/ec2-deepinspectionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ec2Deepinspectionconfiguration.updateEc2DeepInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateEc2DeepInspectionConfigurationResponse, Ec2Deepinspectionconfiguration.UpdateEc2DeepInspectionConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateEc2DeepInspectionConfigurationResponse](src/models/update-ec2-deep-inspection-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrgEc2DeepInspectionConfiguration(request?: Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the Amazon Inspector deep inspection custom paths for your organization. You must be an Amazon Inspector delegated administrator to use this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ec2Deepinspectionconfiguration.updateOrgEc2DeepInspectionConfiguration();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ec2Deepinspectionconfiguration
  .updateOrgEc2DeepInspectionConfiguration()
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Ec2DeepinspectionconfigurationOrgUpdateRequest](src/models/ec2-deepinspectionconfiguration-org-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ec2Deepinspectionconfiguration.updateOrgEc2DeepInspectionConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError](src/resources/ec2-deepinspectionconfiguration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ec2Deepinspectionconfiguration.updateOrgEc2DeepInspectionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Ec2Deepinspectionconfiguration.UpdateOrgEc2DeepInspectionConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ec2Deepinspectionstatus

> Source: [Ec2Deepinspectionstatus](src/resources/ec2-deepinspectionstatus.ts)

<details>
<summary><code>batchGetMemberEc2DeepInspectionStatus(request?: Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusRequest, options?: RequestOptions): ApiPromise&lt;BatchGetMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves Amazon Inspector deep inspection activation status of multiple member accounts within your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ec2Deepinspectionstatus.batchGetMemberEc2DeepInspectionStatus();
  // TODO: Handle 'response' of type BatchGetMemberEc2DeepInspectionStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ec2Deepinspectionstatus.batchGetMemberEc2DeepInspectionStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetMemberEc2DeepInspectionStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Ec2DeepinspectionstatusMemberBatchGetRequest](src/models/ec2-deepinspectionstatus-member-batch-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ec2Deepinspectionstatus.batchGetMemberEc2DeepInspectionStatus(request)`

- **OnSuccess**: <code>[BatchGetMemberEc2DeepInspectionStatusResponse](src/models/batch-get-member-ec2-deep-inspection-status-response.ts)</code>
- **OnError**: throws <code>[Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError](src/resources/ec2-deepinspectionstatus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ec2Deepinspectionstatus.batchGetMemberEc2DeepInspectionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchGetMemberEc2DeepInspectionStatusError&gt;</code>, with `result.value` of type <code>[BatchGetMemberEc2DeepInspectionStatusResponse](src/models/batch-get-member-ec2-deep-inspection-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchUpdateMemberEc2DeepInspectionStatus(request?: Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusRequest, options?: RequestOptions): ApiPromise&lt;BatchUpdateMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Activates or deactivates Amazon Inspector deep inspection for the provided member accounts in your organization. You must be the delegated administrator of an organization in Amazon Inspector to use this API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ec2Deepinspectionstatus.batchUpdateMemberEc2DeepInspectionStatus();
  // TODO: Handle 'response' of type BatchUpdateMemberEc2DeepInspectionStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ec2Deepinspectionstatus.batchUpdateMemberEc2DeepInspectionStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchUpdateMemberEc2DeepInspectionStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Ec2DeepinspectionstatusMemberBatchUpdateRequest](src/models/ec2-deepinspectionstatus-member-batch-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ec2Deepinspectionstatus.batchUpdateMemberEc2DeepInspectionStatus(request)`

- **OnSuccess**: <code>[BatchUpdateMemberEc2DeepInspectionStatusResponse](src/models/batch-update-member-ec2-deep-inspection-status-response.ts)</code>
- **OnError**: throws <code>[Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError](src/resources/ec2-deepinspectionstatus.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ec2Deepinspectionstatus.batchUpdateMemberEc2DeepInspectionStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchUpdateMemberEc2DeepInspectionStatusResponse, Ec2Deepinspectionstatus.BatchUpdateMemberEc2DeepInspectionStatusError&gt;</code>, with `result.value` of type <code>[BatchUpdateMemberEc2DeepInspectionStatusResponse](src/models/batch-update-member-ec2-deep-inspection-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Enable

> Source: [Enable](src/resources/enable.ts)

<details>
<summary><code>enable(request?: Enable.EnableRequestParams, options?: RequestOptions): ApiPromise&lt;EnableResponse, Enable.EnableError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables Amazon Inspector scans for one or more Amazon Web Services accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enable.enable();
  // TODO: Handle 'response' of type EnableResponse
} catch (err) {
  // TODO: Handle 'err' of type Enable.EnableError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enable.enable().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnableResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EnableRequest](src/models/enable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enable.enable(request)`

- **OnSuccess**: <code>[EnableResponse](src/models/enable-response.ts)</code>
- **OnError**: throws <code>[Enable.EnableError](src/resources/enable.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enable.enable(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnableResponse, Enable.EnableError&gt;</code>, with `result.value` of type <code>[EnableResponse](src/models/enable-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Encryptionkey

> Source: [Encryptionkey](src/resources/encryptionkey.ts)

<details>
<summary><code>getEncryptionKey(request: Encryptionkey.GetEncryptionKeyRequest, options?: RequestOptions): ApiPromise&lt;GetEncryptionKeyResponse, Encryptionkey.GetEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an encryption key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.encryptionkey.getEncryptionKey({
    scanType: "some example string",
    resourceType: "some example string",
  });
  // TODO: Handle 'response' of type GetEncryptionKeyResponse
} catch (err) {
  // TODO: Handle 'err' of type Encryptionkey.GetEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.encryptionkey
  .getEncryptionKey({ scanType: "some example string", resourceType: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetEncryptionKeyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>scanType</code> | <code>string</code> | The scan type the key encrypts. |
| <code>resourceType</code> | <code>string</code> | The resource type the key encrypts. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.encryptionkey.getEncryptionKey(request)`

- **OnSuccess**: <code>[GetEncryptionKeyResponse](src/models/get-encryption-key-response.ts)</code>
- **OnError**: throws <code>[Encryptionkey.GetEncryptionKeyError](src/resources/encryptionkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.encryptionkey.getEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetEncryptionKeyResponse, Encryptionkey.GetEncryptionKeyError&gt;</code>, with `result.value` of type <code>[GetEncryptionKeyResponse](src/models/get-encryption-key-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>resetEncryptionKey(request?: Encryptionkey.ResetEncryptionKeyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Encryptionkey.ResetEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Resets an encryption key. After the key is reset your resources will be encrypted by an Amazon Web Services owned key.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.encryptionkey.resetEncryptionKey();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Encryptionkey.ResetEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.encryptionkey.resetEncryptionKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EncryptionkeyResetRequest](src/models/encryptionkey-reset-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.encryptionkey.resetEncryptionKey(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Encryptionkey.ResetEncryptionKeyError](src/resources/encryptionkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.encryptionkey.resetEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Encryptionkey.ResetEncryptionKeyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateEncryptionKey(request?: Encryptionkey.UpdateEncryptionKeyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Encryptionkey.UpdateEncryptionKeyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an encryption key. A ResourceNotFoundException means that an Amazon Web Services owned key is being used for encryption.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.encryptionkey.updateEncryptionKey();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Encryptionkey.UpdateEncryptionKeyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.encryptionkey.updateEncryptionKey().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EncryptionkeyUpdateRequest](src/models/encryptionkey-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.encryptionkey.updateEncryptionKey(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Encryptionkey.UpdateEncryptionKeyError](src/resources/encryptionkey.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.encryptionkey.updateEncryptionKey(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Encryptionkey.UpdateEncryptionKeyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Filters

> Source: [Filters](src/resources/filters.ts)

<details>
<summary><code>createFilter(request?: Filters.CreateFilterRequest, options?: RequestOptions): ApiPromise&lt;CreateFilterResponse, Filters.CreateFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a filter resource using specified filter criteria. When the filter action is set to SUPPRESS this action creates a suppression rule.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.createFilter();
  // TODO: Handle 'response' of type CreateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filters.CreateFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters.createFilter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FiltersCreateRequest](src/models/filters-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.createFilter(request)`

- **OnSuccess**: <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: throws <code>[Filters.CreateFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.createFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFilterResponse, Filters.CreateFilterError&gt;</code>, with `result.value` of type <code>[CreateFilterResponse](src/models/create-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteFilter(request?: Filters.DeleteFilterRequest, options?: RequestOptions): ApiPromise&lt;DeleteFilterResponse, Filters.DeleteFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a filter resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.deleteFilter();
  // TODO: Handle 'response' of type DeleteFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filters.DeleteFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters.deleteFilter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FiltersDeleteRequest](src/models/filters-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.deleteFilter(request)`

- **OnSuccess**: <code>[DeleteFilterResponse](src/models/delete-filter-response.ts)</code>
- **OnError**: throws <code>[Filters.DeleteFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.deleteFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteFilterResponse, Filters.DeleteFilterError&gt;</code>, with `result.value` of type <code>[DeleteFilterResponse](src/models/delete-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFilters(request?: Filters.ListFiltersRequest, options?: RequestOptions): ApiPromise&lt;ListFiltersResponse, Filters.ListFiltersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the filters associated with your account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.listFilters();
  // TODO: Handle 'response' of type ListFiltersResponse
} catch (err) {
  // TODO: Handle 'err' of type Filters.ListFiltersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters.listFilters().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFiltersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FiltersListRequest](src/models/filters-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.listFilters(request)`

- **OnSuccess**: <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: throws <code>[Filters.ListFiltersError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.listFilters(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFiltersResponse, Filters.ListFiltersError&gt;</code>, with `result.value` of type <code>[ListFiltersResponse](src/models/list-filters-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateFilter(request?: Filters.UpdateFilterRequest, options?: RequestOptions): ApiPromise&lt;UpdateFilterResponse, Filters.UpdateFilterError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Specifies the action that is to be applied to the findings that match the filter.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.filters.updateFilter();
  // TODO: Handle 'response' of type UpdateFilterResponse
} catch (err) {
  // TODO: Handle 'err' of type Filters.UpdateFilterError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.filters.updateFilter().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateFilterResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FiltersUpdateRequest](src/models/filters-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.filters.updateFilter(request)`

- **OnSuccess**: <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: throws <code>[Filters.UpdateFilterError](src/resources/filters.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.filters.updateFilter(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateFilterResponse, Filters.UpdateFilterError&gt;</code>, with `result.value` of type <code>[UpdateFilterResponse](src/models/update-filter-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Findings

> Source: [Findings](src/resources/findings.ts)

<details>
<summary><code>batchGetFindingDetails(request?: Findings.BatchGetFindingDetailsRequest, options?: RequestOptions): ApiPromise&lt;BatchGetFindingDetailsResponse, Findings.BatchGetFindingDetailsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets vulnerability details for findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.batchGetFindingDetails({
    body: {
      findingArns: [
        "arn:aws:inspector2:eu-west-1:123456789012:finding/78b88cc9aa1d78b6e14fde90d774dde7",
        "arn:aws:inspector2:eu-west-1:111111111111:finding/78b88cc9aa1d78b6e14fde90d874dde7",
      ],
    },
  });
  // TODO: Handle 'response' of type BatchGetFindingDetailsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.BatchGetFindingDetailsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .batchGetFindingDetails({
    body: {
      findingArns: [
        "arn:aws:inspector2:eu-west-1:123456789012:finding/78b88cc9aa1d78b6e14fde90d774dde7",
        "arn:aws:inspector2:eu-west-1:111111111111:finding/78b88cc9aa1d78b6e14fde90d874dde7",
      ],
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetFindingDetailsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsDetailsBatchGetRequest](src/models/findings-details-batch-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.batchGetFindingDetails(request)`

- **OnSuccess**: <code>[BatchGetFindingDetailsResponse](src/models/batch-get-finding-details-response.ts)</code>
- **OnError**: throws <code>[Findings.BatchGetFindingDetailsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.batchGetFindingDetails(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetFindingDetailsResponse, Findings.BatchGetFindingDetailsError&gt;</code>, with `result.value` of type <code>[BatchGetFindingDetailsResponse](src/models/batch-get-finding-details-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeFindings(request: Findings.DescribeFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Findings.DescribeFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the findings that are specified by the ARNs of the findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.findings.describeFindings({
    xAmzTarget: XAmzTargetInspector2FindingsApi.InspectorServiceDescribeFindings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Findings.DescribeFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .describeFindings({ xAmzTarget: XAmzTargetInspector2FindingsApi.InspectorServiceDescribeFindings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInspector2FindingsApi](src/models/xamz-target-inspector2-findings-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.describeFindings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Findings.DescribeFindingsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.describeFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Findings.DescribeFindingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsReportStatus(request?: Findings.GetFindingsReportStatusRequest, options?: RequestOptions): ApiPromise&lt;GetFindingsReportStatusResponse, Findings.GetFindingsReportStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of a findings report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.getFindingsReportStatus();
  // TODO: Handle 'response' of type GetFindingsReportStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.GetFindingsReportStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.getFindingsReportStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsReportStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReportingStatusGetRequest](src/models/reporting-status-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.getFindingsReportStatus(request)`

- **OnSuccess**: <code>[GetFindingsReportStatusResponse](src/models/get-findings-report-status-response.ts)</code>
- **OnError**: throws <code>[Findings.GetFindingsReportStatusError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.getFindingsReportStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsReportStatusResponse, Findings.GetFindingsReportStatusError&gt;</code>, with `result.value` of type <code>[GetFindingsReportStatusResponse](src/models/get-findings-report-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindingAggregations(request?: Findings.ListFindingAggregationsRequest, options?: RequestOptions): ApiPromise&lt;ListFindingAggregationsResponse, Findings.ListFindingAggregationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists aggregated finding data for your environment based on specific criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.listFindingAggregations();
  // TODO: Handle 'response' of type ListFindingAggregationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.ListFindingAggregationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.listFindingAggregations().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingAggregationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsAggregationListRequest](src/models/findings-aggregation-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.listFindingAggregations(request)`

- **OnSuccess**: <code>[ListFindingAggregationsResponse](src/models/list-finding-aggregations-response.ts)</code>
- **OnError**: throws <code>[Findings.ListFindingAggregationsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.listFindingAggregations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingAggregationsResponse, Findings.ListFindingAggregationsError&gt;</code>, with `result.value` of type <code>[ListFindingAggregationsResponse](src/models/list-finding-aggregations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindings(request?: Findings.ListFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;ListFindingsResponse, Findings.ListFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists findings for your environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.findings.listFindings();
  // TODO: Handle 'response' of type ListFindingsResponse
} catch (err) {
  // TODO: Handle 'err' of type Findings.ListFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings.listFindings().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListFindingsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FindingsListRequest](src/models/findings-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.listFindings(request)`

- **OnSuccess**: <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: throws <code>[Findings.ListFindingsError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.listFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListFindingsResponse, Findings.ListFindingsError&gt;</code>, with `result.value` of type <code>[ListFindingsResponse](src/models/list-findings-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listFindingsInspector2FindingsApi(request: Findings.ListFindingsInspector2FindingsApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Findings.ListFindingsInspector2FindingsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists findings that are generated by the assessment runs that are specified by the ARNs of the assessment runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.findings.listFindingsInspector2FindingsApi({
    xAmzTarget: XAmzTargetListFindings.InspectorServiceListFindings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Findings.ListFindingsInspector2FindingsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.findings
  .listFindingsInspector2FindingsApi({ xAmzTarget: XAmzTargetListFindings.InspectorServiceListFindings })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListFindings](src/models/xamz-target-list-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.findings.listFindingsInspector2FindingsApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Findings.ListFindingsInspector2FindingsApiError](src/resources/findings.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.findings.listFindingsInspector2FindingsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Findings.ListFindingsInspector2FindingsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## FreetrialinfoApi

> Source: [FreetrialinfoApi](src/resources/freetrialinfo-api.ts)

<details>
<summary><code>batchGetFreeTrialInfo(request?: FreetrialinfoApi.BatchGetFreeTrialInfoRequest, options?: RequestOptions): ApiPromise&lt;BatchGetFreeTrialInfoResponse, FreetrialinfoApi.BatchGetFreeTrialInfoError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets free trial status for multiple Amazon Web Services accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.freetrialinfoApi.batchGetFreeTrialInfo();
  // TODO: Handle 'response' of type BatchGetFreeTrialInfoResponse
} catch (err) {
  // TODO: Handle 'err' of type FreetrialinfoApi.BatchGetFreeTrialInfoError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.freetrialinfoApi.batchGetFreeTrialInfo().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetFreeTrialInfoResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[FreetrialinfoBatchgetRequest](src/models/freetrialinfo-batchget-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.freetrialinfoApi.batchGetFreeTrialInfo(request)`

- **OnSuccess**: <code>[BatchGetFreeTrialInfoResponse](src/models/batch-get-free-trial-info-response.ts)</code>
- **OnError**: throws <code>[FreetrialinfoApi.BatchGetFreeTrialInfoError](src/resources/freetrialinfo-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.freetrialinfoApi.batchGetFreeTrialInfo(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetFreeTrialInfoResponse, FreetrialinfoApi.BatchGetFreeTrialInfoError&gt;</code>, with `result.value` of type <code>[BatchGetFreeTrialInfoResponse](src/models/batch-get-free-trial-info-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Members

> Source: [Members](src/resources/members.ts)

<details>
<summary><code>associateMember(request?: Members.AssociateMemberRequest, options?: RequestOptions): ApiPromise&lt;AssociateMemberResponse, Members.AssociateMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates an Amazon Web Services account with an Amazon Inspector delegated administrator. An HTTP 200 response indicates the association was successfully started, but doesn’t indicate whether it was completed. You can check if the association completed by using ListMembers for multiple accounts or GetMembers for a single account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.associateMember();
  // TODO: Handle 'response' of type AssociateMemberResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.AssociateMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.associateMember().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type AssociateMemberResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembersAssociateRequest](src/models/members-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.associateMember(request)`

- **OnSuccess**: <code>[AssociateMemberResponse](src/models/associate-member-response.ts)</code>
- **OnError**: throws <code>[Members.AssociateMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.associateMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;AssociateMemberResponse, Members.AssociateMemberError&gt;</code>, with `result.value` of type <code>[AssociateMemberResponse](src/models/associate-member-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateMember(request?: Members.DisassociateMemberRequest, options?: RequestOptions): ApiPromise&lt;DisassociateMemberResponse, Members.DisassociateMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a member account from an Amazon Inspector delegated administrator.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.disassociateMember();
  // TODO: Handle 'response' of type DisassociateMemberResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.DisassociateMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.disassociateMember().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisassociateMemberResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembersDisassociateRequest](src/models/members-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.disassociateMember(request)`

- **OnSuccess**: <code>[DisassociateMemberResponse](src/models/disassociate-member-response.ts)</code>
- **OnError**: throws <code>[Members.DisassociateMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.disassociateMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisassociateMemberResponse, Members.DisassociateMemberError&gt;</code>, with `result.value` of type <code>[DisassociateMemberResponse](src/models/disassociate-member-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getMember(request?: Members.GetMemberRequest, options?: RequestOptions): ApiPromise&lt;GetMemberResponse, Members.GetMemberError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets member information for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.getMember();
  // TODO: Handle 'response' of type GetMemberResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.GetMemberError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.getMember().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetMemberResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembersGetRequest](src/models/members-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.getMember(request)`

- **OnSuccess**: <code>[GetMemberResponse](src/models/get-member-response.ts)</code>
- **OnError**: throws <code>[Members.GetMemberError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.getMember(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetMemberResponse, Members.GetMemberError&gt;</code>, with `result.value` of type <code>[GetMemberResponse](src/models/get-member-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listMembers(request?: Members.ListMembersRequest, options?: RequestOptions): ApiPromise&lt;ListMembersResponse, Members.ListMembersError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List members associated with the Amazon Inspector delegated administrator for your organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.members.listMembers();
  // TODO: Handle 'response' of type ListMembersResponse
} catch (err) {
  // TODO: Handle 'err' of type Members.ListMembersError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.members.listMembers().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListMembersResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[MembersListRequest](src/models/members-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.members.listMembers(request)`

- **OnSuccess**: <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: throws <code>[Members.ListMembersError](src/resources/members.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.members.listMembers(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListMembersResponse, Members.ListMembersError&gt;</code>, with `result.value` of type <code>[ListMembersResponse](src/models/list-members-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Ondemand

> Source: [Ondemand](src/resources/ondemand.ts)

<details>
<summary><code>getOnDemandScanStatus(request?: Ondemand.GetOnDemandScanStatusRequest, options?: RequestOptions): ApiPromise&lt;GetOnDemandScanStatusResponse, Ondemand.GetOnDemandScanStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the status of a specific on-demand scan for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ondemand.getOnDemandScanStatus();
  // TODO: Handle 'response' of type GetOnDemandScanStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Ondemand.GetOnDemandScanStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ondemand.getOnDemandScanStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetOnDemandScanStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OndemandScanStatusRequest](src/models/ondemand-scan-status-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ondemand.getOnDemandScanStatus(request)`

- **OnSuccess**: <code>[GetOnDemandScanStatusResponse](src/models/get-on-demand-scan-status-response.ts)</code>
- **OnError**: throws <code>[Ondemand.GetOnDemandScanStatusError](src/resources/ondemand.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ondemand.getOnDemandScanStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetOnDemandScanStatusResponse, Ondemand.GetOnDemandScanStatusError&gt;</code>, with `result.value` of type <code>[GetOnDemandScanStatusResponse](src/models/get-on-demand-scan-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listOnDemandScans(request?: Ondemand.ListOnDemandScansRequest, options?: RequestOptions): ApiPromise&lt;ListOnDemandScansResponse, Ondemand.ListOnDemandScansError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the on-demand scans for a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ondemand.listOnDemandScans();
  // TODO: Handle 'response' of type ListOnDemandScansResponse
} catch (err) {
  // TODO: Handle 'err' of type Ondemand.ListOnDemandScansError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ondemand.listOnDemandScans().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListOnDemandScansResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OndemandScansRequest](src/models/ondemand-scans-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ondemand.listOnDemandScans(request)`

- **OnSuccess**: <code>[ListOnDemandScansResponse](src/models/list-on-demand-scans-response.ts)</code>
- **OnError**: throws <code>[Ondemand.ListOnDemandScansError](src/resources/ondemand.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ondemand.listOnDemandScans(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListOnDemandScansResponse, Ondemand.ListOnDemandScansError&gt;</code>, with `result.value` of type <code>[ListOnDemandScansResponse](src/models/list-on-demand-scans-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startOnDemandScan(request?: Ondemand.StartOnDemandScanRequest, options?: RequestOptions): ApiPromise&lt;StartOnDemandScanResponse, Ondemand.StartOnDemandScanError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an on-demand scan of the specified resource, such as an Amazon Machine Image (AMI).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.ondemand.startOnDemandScan();
  // TODO: Handle 'response' of type StartOnDemandScanResponse
} catch (err) {
  // TODO: Handle 'err' of type Ondemand.StartOnDemandScanError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.ondemand.startOnDemandScan().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartOnDemandScanResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[OndemandScanRequest](src/models/ondemand-scan-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.ondemand.startOnDemandScan(request)`

- **OnSuccess**: <code>[StartOnDemandScanResponse](src/models/start-on-demand-scan-response.ts)</code>
- **OnError**: throws <code>[Ondemand.StartOnDemandScanError](src/resources/ondemand.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.ondemand.startOnDemandScan(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartOnDemandScanResponse, Ondemand.StartOnDemandScanError&gt;</code>, with `result.value` of type <code>[StartOnDemandScanResponse](src/models/start-on-demand-scan-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>addAttributesToFindings(request: Operations.AddAttributesToFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.AddAttributesToFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Assigns attributes (key and value pairs) to the findings that are specified by the ARNs of the findings.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.addAttributesToFindings({
    xAmzTarget: XAmzTargetAddAttributesToFindings.InspectorServiceAddAttributesToFindings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.AddAttributesToFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .addAttributesToFindings({
    xAmzTarget: XAmzTargetAddAttributesToFindings.InspectorServiceAddAttributesToFindings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetAddAttributesToFindings](src/models/xamz-target-add-attributes-to-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.addAttributesToFindings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.AddAttributesToFindingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.addAttributesToFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.AddAttributesToFindingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createExclusionsPreview(request: Operations.CreateExclusionsPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateExclusionsPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts the generation of an exclusions preview for the specified assessment template. The exclusions preview lists the potential exclusions (ExclusionPreview) that Inspector can detect before it runs the assessment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createExclusionsPreview({
    xAmzTarget: XAmzTargetCreateExclusionsPreview.InspectorServiceCreateExclusionsPreview,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateExclusionsPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createExclusionsPreview({
    xAmzTarget: XAmzTargetCreateExclusionsPreview.InspectorServiceCreateExclusionsPreview,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateExclusionsPreview](src/models/xamz-target-create-exclusions-preview.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createExclusionsPreview(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateExclusionsPreviewError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createExclusionsPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateExclusionsPreviewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createResourceGroup(request: Operations.CreateResourceGroupRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.CreateResourceGroupError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a resource group using the specified set of tags (key and value pairs) that are used to select the EC2 instances to be included in an Amazon Inspector assessment target. The created resource group is then used to create an Amazon Inspector assessment target. For more information, see CreateAssessmentTarget.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.createResourceGroup({
    xAmzTarget: XAmzTargetCreateResourceGroup.InspectorServiceCreateResourceGroup,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.CreateResourceGroupError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .createResourceGroup({ xAmzTarget: XAmzTargetCreateResourceGroup.InspectorServiceCreateResourceGroup })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetCreateResourceGroup](src/models/xamz-target-create-resource-group.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.createResourceGroup(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.CreateResourceGroupError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.createResourceGroup(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.CreateResourceGroupError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeCrossAccountAccessRole(request: Operations.DescribeCrossAccountAccessRoleRequest, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeCrossAccountAccessRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the IAM role that enables Amazon Inspector to access your AWS account.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeCrossAccountAccessRole({
    xAmzTarget: XAmzTargetDescribeCrossAccountAccessRole.InspectorServiceDescribeCrossAccountAccessRole,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeCrossAccountAccessRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeCrossAccountAccessRole({
    xAmzTarget: XAmzTargetDescribeCrossAccountAccessRole.InspectorServiceDescribeCrossAccountAccessRole,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeCrossAccountAccessRole](src/models/xamz-target-describe-cross-account-access-role.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeCrossAccountAccessRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeCrossAccountAccessRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeCrossAccountAccessRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeCrossAccountAccessRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeExclusions(request: Operations.DescribeExclusionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeExclusionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the exclusions that are specified by the exclusions' ARNs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeExclusions({
    xAmzTarget: XAmzTargetDescribeExclusions.InspectorServiceDescribeExclusions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeExclusionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeExclusions({ xAmzTarget: XAmzTargetDescribeExclusions.InspectorServiceDescribeExclusions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeExclusions](src/models/xamz-target-describe-exclusions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeExclusions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeExclusionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeExclusions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeExclusionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeResourceGroups(request: Operations.DescribeResourceGroupsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeResourceGroupsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the resource groups that are specified by the ARNs of the resource groups.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeResourceGroups({
    xAmzTarget: XAmzTargetDescribeResourceGroups.InspectorServiceDescribeResourceGroups,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeResourceGroupsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeResourceGroups({
    xAmzTarget: XAmzTargetDescribeResourceGroups.InspectorServiceDescribeResourceGroups,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeResourceGroups](src/models/xamz-target-describe-resource-groups.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeResourceGroups(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeResourceGroupsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeResourceGroups(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeResourceGroupsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeRulesPackages(request: Operations.DescribeRulesPackagesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.DescribeRulesPackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes the rules packages that are specified by the ARNs of the rules packages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.describeRulesPackages({
    xAmzTarget: XAmzTargetDescribeRulesPackages.InspectorServiceDescribeRulesPackages,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeRulesPackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeRulesPackages({
    xAmzTarget: XAmzTargetDescribeRulesPackages.InspectorServiceDescribeRulesPackages,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetDescribeRulesPackages](src/models/xamz-target-describe-rules-packages.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeRulesPackages(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.DescribeRulesPackagesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeRulesPackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.DescribeRulesPackagesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssessmentReport(request: Operations.GetAssessmentReportRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetAssessmentReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Produces an assessment report that includes detailed and comprehensive results of a specified assessment run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getAssessmentReport({
    xAmzTarget: XAmzTargetGetAssessmentReport.InspectorServiceGetAssessmentReport,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetAssessmentReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getAssessmentReport({ xAmzTarget: XAmzTargetGetAssessmentReport.InspectorServiceGetAssessmentReport })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetAssessmentReport](src/models/xamz-target-get-assessment-report.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getAssessmentReport(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetAssessmentReportError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getAssessmentReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetAssessmentReportError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getClustersForImage(request?: Operations.GetClustersForImageRequest, options?: RequestOptions): ApiPromise&lt;GetClustersForImageResponse, Operations.GetClustersForImageError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns a list of clusters and metadata associated with an image.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getClustersForImage();
  // TODO: Handle 'response' of type GetClustersForImageResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetClustersForImageError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getClustersForImage().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetClustersForImageResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ClusterGetRequest](src/models/cluster-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getClustersForImage(request)`

- **OnSuccess**: <code>[GetClustersForImageResponse](src/models/get-clusters-for-image-response.ts)</code>
- **OnError**: throws <code>[Operations.GetClustersForImageError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getClustersForImage(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetClustersForImageResponse, Operations.GetClustersForImageError&gt;</code>, with `result.value` of type <code>[GetClustersForImageResponse](src/models/get-clusters-for-image-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getExclusionsPreview(request: Operations.GetExclusionsPreviewRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetExclusionsPreviewError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the exclusions preview (a list of ExclusionPreview objects) specified by the preview token. You can obtain the preview token by running the CreateExclusionsPreview API.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getExclusionsPreview({
    xAmzTarget: XAmzTargetGetExclusionsPreview.InspectorServiceGetExclusionsPreview,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetExclusionsPreviewError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getExclusionsPreview({ xAmzTarget: XAmzTargetGetExclusionsPreview.InspectorServiceGetExclusionsPreview })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetExclusionsPreview](src/models/xamz-target-get-exclusions-preview.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getExclusionsPreview(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetExclusionsPreviewError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getExclusionsPreview(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetExclusionsPreviewError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getTelemetryMetadata(request: Operations.GetTelemetryMetadataRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.GetTelemetryMetadataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Information about the data that is collected for the specified assessment run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.getTelemetryMetadata({
    xAmzTarget: XAmzTargetGetTelemetryMetadata.InspectorServiceGetTelemetryMetadata,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetTelemetryMetadataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getTelemetryMetadata({ xAmzTarget: XAmzTargetGetTelemetryMetadata.InspectorServiceGetTelemetryMetadata })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetGetTelemetryMetadata](src/models/xamz-target-get-telemetry-metadata.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getTelemetryMetadata(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.GetTelemetryMetadataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getTelemetryMetadata(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.GetTelemetryMetadataError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssessmentRunAgents(request: Operations.ListAssessmentRunAgentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListAssessmentRunAgentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the agents of the assessment runs that are specified by the ARNs of the assessment runs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listAssessmentRunAgents({
    xAmzTarget: XAmzTargetListAssessmentRunAgents.InspectorServiceListAssessmentRunAgents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssessmentRunAgentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssessmentRunAgents({
    xAmzTarget: XAmzTargetListAssessmentRunAgents.InspectorServiceListAssessmentRunAgents,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListAssessmentRunAgents](src/models/xamz-target-list-assessment-run-agents.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssessmentRunAgents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListAssessmentRunAgentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssessmentRunAgents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListAssessmentRunAgentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listConnectorScanConfigurations(request?: Operations.ListConnectorScanConfigurationsRequest, options?: RequestOptions): ApiPromise&lt;ListConnectorScanConfigurationsResponse, Operations.ListConnectorScanConfigurationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists scan configurations for Amazon Web Services Config connectors. Results are paginated. Use the nextToken parameter to retrieve the next page of results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listConnectorScanConfigurations({
    body: {
      awsConfigConnectorArns: [
        "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
      ],
      maxResults: 10,
    },
  });
  // TODO: Handle 'response' of type ListConnectorScanConfigurationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListConnectorScanConfigurationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listConnectorScanConfigurations({
    body: {
      awsConfigConnectorArns: [
        "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
      ],
      maxResults: 10,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListConnectorScanConfigurationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorscanconfigurationsListRequest](src/models/connectorscanconfigurations-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listConnectorScanConfigurations(request)`

- **OnSuccess**: <code>[ListConnectorScanConfigurationsResponse](src/models/list-connector-scan-configurations-response.ts)</code>
- **OnError**: throws <code>[Operations.ListConnectorScanConfigurationsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listConnectorScanConfigurations(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListConnectorScanConfigurationsResponse, Operations.ListConnectorScanConfigurationsError&gt;</code>, with `result.value` of type <code>[ListConnectorScanConfigurationsResponse](src/models/list-connector-scan-configurations-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEventSubscriptions(request: Operations.ListEventSubscriptionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListEventSubscriptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all the event subscriptions for the assessment template that is specified by the ARN of the assessment template. For more information, see SubscribeToEvent and UnsubscribeFromEvent.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listEventSubscriptions({
    xAmzTarget: XAmzTargetListEventSubscriptions.InspectorServiceListEventSubscriptions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListEventSubscriptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listEventSubscriptions({
    xAmzTarget: XAmzTargetListEventSubscriptions.InspectorServiceListEventSubscriptions,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListEventSubscriptions](src/models/xamz-target-list-event-subscriptions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listEventSubscriptions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListEventSubscriptionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listEventSubscriptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListEventSubscriptionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExclusions(request: Operations.ListExclusionsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListExclusionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

List exclusions that are generated by the assessment run.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listExclusions({
    xAmzTarget: XAmzTargetListExclusions.InspectorServiceListExclusions,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListExclusionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listExclusions({ xAmzTarget: XAmzTargetListExclusions.InspectorServiceListExclusions })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListExclusions](src/models/xamz-target-list-exclusions.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listExclusions(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListExclusionsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listExclusions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListExclusionsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listRulesPackages(request: Operations.ListRulesPackagesRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.ListRulesPackagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all available Amazon Inspector rules packages.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.listRulesPackages({
    xAmzTarget: XAmzTargetListRulesPackages.InspectorServiceListRulesPackages,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListRulesPackagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listRulesPackages({ xAmzTarget: XAmzTargetListRulesPackages.InspectorServiceListRulesPackages })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetListRulesPackages](src/models/xamz-target-list-rules-packages.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listRulesPackages(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.ListRulesPackagesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listRulesPackages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.ListRulesPackagesError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>previewAgents(request: Operations.PreviewAgentsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.PreviewAgentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Previews the agents installed on the EC2 instances that are part of the specified assessment target.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.previewAgents({
    xAmzTarget: XAmzTargetInspector2OperationsApi.InspectorServicePreviewAgents,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.PreviewAgentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .previewAgents({ xAmzTarget: XAmzTargetInspector2OperationsApi.InspectorServicePreviewAgents })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInspector2OperationsApi](src/models/xamz-target-inspector2-operations-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.previewAgents(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.PreviewAgentsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.previewAgents(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.PreviewAgentsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>registerCrossAccountAccessRole(request: Operations.RegisterCrossAccountAccessRoleRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RegisterCrossAccountAccessRoleError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Registers the IAM role that grants Amazon Inspector access to AWS Services needed to perform security assessments.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.registerCrossAccountAccessRole({
    xAmzTarget: XAmzTargetRegisterCrossAccountAccessRole.InspectorServiceRegisterCrossAccountAccessRole,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RegisterCrossAccountAccessRoleError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .registerCrossAccountAccessRole({
    xAmzTarget: XAmzTargetRegisterCrossAccountAccessRole.InspectorServiceRegisterCrossAccountAccessRole,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRegisterCrossAccountAccessRole](src/models/xamz-target-register-cross-account-access-role.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.registerCrossAccountAccessRole(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RegisterCrossAccountAccessRoleError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.registerCrossAccountAccessRole(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RegisterCrossAccountAccessRoleError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>removeAttributesFromFindings(request: Operations.RemoveAttributesFromFindingsRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.RemoveAttributesFromFindingsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes entire attributes (key and value pairs) from the findings that are specified by the ARNs of the findings where an attribute with the specified key exists.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.removeAttributesFromFindings({
    xAmzTarget: XAmzTargetRemoveAttributesFromFindings.InspectorServiceRemoveAttributesFromFindings,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.RemoveAttributesFromFindingsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .removeAttributesFromFindings({
    xAmzTarget: XAmzTargetRemoveAttributesFromFindings.InspectorServiceRemoveAttributesFromFindings,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetRemoveAttributesFromFindings](src/models/xamz-target-remove-attributes-from-findings.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.removeAttributesFromFindings(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.RemoveAttributesFromFindingsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.removeAttributesFromFindings(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.RemoveAttributesFromFindingsError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>scanSbom(request?: Operations.ScanSbomRequestParams, options?: RequestOptions): ApiPromise&lt;ScanSbomResponse, Operations.ScanSbomError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Scans a provided CycloneDX 1.5 SBOM and reports on any vulnerabilities discovered in that SBOM. You can generate compatible SBOMs for your resources using the Amazon Inspector SBOM generator. The output of this action reports NVD and CVSS scores when NVD and CVSS scores are available. Because the output reports both scores, you might notice a discrepency between them. However, you can triage the severity of either score depending on the vendor of your choosing.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.scanSbom({
    body: {
      sbom: {
        bomFormat: "CycloneDX",
        specVersion: "1.5",
        components: [
          {
            type: "library",
            name: "log4j-core",
            purl: "pkg:maven/org.apache.logging.log4j/log4j-core@2.17.0",
          },
        ],
      },
      outputFormat: OutputFormat.CycloneDx15,
    },
  });
  // TODO: Handle 'response' of type ScanSbomResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ScanSbomError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .scanSbom({
    body: {
      sbom: {
        bomFormat: "CycloneDX",
        specVersion: "1.5",
        components: [
          {
            type: "library",
            name: "log4j-core",
            purl: "pkg:maven/org.apache.logging.log4j/log4j-core@2.17.0",
          },
        ],
      },
      outputFormat: OutputFormat.CycloneDx15,
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ScanSbomResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ScanSbomRequest](src/models/scan-sbom-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.scanSbom(request)`

- **OnSuccess**: <code>[ScanSbomResponse](src/models/scan-sbom-response.ts)</code>
- **OnError**: throws <code>[Operations.ScanSbomError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.scanSbom(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ScanSbomResponse, Operations.ScanSbomError&gt;</code>, with `result.value` of type <code>[ScanSbomResponse](src/models/scan-sbom-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>subscribeToEvent(request: Operations.SubscribeToEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.SubscribeToEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.subscribeToEvent({
    xAmzTarget: XAmzTargetSubscribeToEvent.InspectorServiceSubscribeToEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.SubscribeToEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .subscribeToEvent({ xAmzTarget: XAmzTargetSubscribeToEvent.InspectorServiceSubscribeToEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSubscribeToEvent](src/models/xamz-target-subscribe-to-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.subscribeToEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.SubscribeToEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.subscribeToEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.SubscribeToEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>unsubscribeFromEvent(request: Operations.UnsubscribeFromEventRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Operations.UnsubscribeFromEventError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables the process of sending Amazon Simple Notification Service (SNS) notifications about a specified event to a specified SNS topic.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.operations.unsubscribeFromEvent({
    xAmzTarget: XAmzTargetUnsubscribeFromEvent.InspectorServiceUnsubscribeFromEvent,
  });
} catch (err) {
  // TODO: Handle 'err' of type Operations.UnsubscribeFromEventError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .unsubscribeFromEvent({ xAmzTarget: XAmzTargetUnsubscribeFromEvent.InspectorServiceUnsubscribeFromEvent })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetUnsubscribeFromEvent](src/models/xamz-target-unsubscribe-from-event.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.unsubscribeFromEvent(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Operations.UnsubscribeFromEventError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.unsubscribeFromEvent(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Operations.UnsubscribeFromEventError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateConnectorScanConfiguration(request?: Operations.UpdateConnectorScanConfigurationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Operations.UpdateConnectorScanConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates scan configuration settings for resources associated with an Amazon Web Services Config connector.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.updateConnectorScanConfiguration({
    body: {
      awsConfigConnectorArn:
        "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
      scanConfiguration: { containerImageScanning: { pushDuration: "DAYS_30", pullDuration: "DAYS_14" } },
    },
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Operations.UpdateConnectorScanConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .updateConnectorScanConfiguration({
    body: {
      awsConfigConnectorArn:
        "arn:aws:config:us-east-1:123456789012:connector/azure/a7bc5463-04ce-4b52-901e-f26f7292a4a7/2fbed4bd-5b95-4947-a751-8defc76ecdae",
      scanConfiguration: { containerImageScanning: { pushDuration: "DAYS_30", pullDuration: "DAYS_14" } },
    },
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConnectorscanconfigurationUpdateRequest](src/models/connectorscanconfiguration-update-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.updateConnectorScanConfiguration(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Operations.UpdateConnectorScanConfigurationError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.updateConnectorScanConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Operations.UpdateConnectorScanConfigurationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## OrganizationConfiguration

> Source: [OrganizationConfiguration](src/resources/organization-configuration.ts)

<details>
<summary><code>describeOrganizationConfiguration(options?: RequestOptions): ApiPromise&lt;DescribeOrganizationConfigurationResponse, OrganizationConfiguration.DescribeOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describe Amazon Inspector configuration settings for an Amazon Web Services organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizationConfiguration.describeOrganizationConfiguration();
  // TODO: Handle 'response' of type DescribeOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type OrganizationConfiguration.DescribeOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizationConfiguration.describeOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizationConfiguration.describeOrganizationConfiguration()`

- **OnSuccess**: <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[OrganizationConfiguration.DescribeOrganizationConfigurationError](src/resources/organization-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizationConfiguration.describeOrganizationConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeOrganizationConfigurationResponse, OrganizationConfiguration.DescribeOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeOrganizationConfigurationResponse](src/models/describe-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateOrganizationConfiguration(request?: OrganizationConfiguration.UpdateOrganizationConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateOrganizationConfigurationResponse, OrganizationConfiguration.UpdateOrganizationConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the configurations for your Amazon Inspector organization.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.organizationConfiguration.updateOrganizationConfiguration();
  // TODO: Handle 'response' of type UpdateOrganizationConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type OrganizationConfiguration.UpdateOrganizationConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.organizationConfiguration.updateOrganizationConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateOrganizationConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UpdateOrganizationConfigurationResponse](src/models/update-organization-configuration-response.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.organizationConfiguration.updateOrganizationConfiguration(request)`

- **OnSuccess**: <code>[UpdateOrganizationConfigurationResponse](src/models/update-organization-configuration-response.ts)</code>
- **OnError**: throws <code>[OrganizationConfiguration.UpdateOrganizationConfigurationError](src/resources/organization-configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.organizationConfiguration.updateOrganizationConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateOrganizationConfigurationResponse, OrganizationConfiguration.UpdateOrganizationConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateOrganizationConfigurationResponse](src/models/update-organization-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Reporting

> Source: [Reporting](src/resources/reporting.ts)

<details>
<summary><code>cancelFindingsReport(request?: Reporting.CancelFindingsReportRequest, options?: RequestOptions): ApiPromise&lt;CancelFindingsReportResponse, Reporting.CancelFindingsReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels the given findings report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reporting.cancelFindingsReport();
  // TODO: Handle 'response' of type CancelFindingsReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Reporting.CancelFindingsReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reporting.cancelFindingsReport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelFindingsReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReportingCancelRequest](src/models/reporting-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reporting.cancelFindingsReport(request)`

- **OnSuccess**: <code>[CancelFindingsReportResponse](src/models/cancel-findings-report-response.ts)</code>
- **OnError**: throws <code>[Reporting.CancelFindingsReportError](src/resources/reporting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reporting.cancelFindingsReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelFindingsReportResponse, Reporting.CancelFindingsReportError&gt;</code>, with `result.value` of type <code>[CancelFindingsReportResponse](src/models/cancel-findings-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createFindingsReport(request?: Reporting.CreateFindingsReportRequest, options?: RequestOptions): ApiPromise&lt;CreateFindingsReportResponse, Reporting.CreateFindingsReportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a finding report. By default only ACTIVE findings are returned in the report. To see SUPRESSED or CLOSED findings you must specify a value for the findingStatus filter criteria.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reporting.createFindingsReport();
  // TODO: Handle 'response' of type CreateFindingsReportResponse
} catch (err) {
  // TODO: Handle 'err' of type Reporting.CreateFindingsReportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reporting.createFindingsReport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateFindingsReportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReportingCreateRequest](src/models/reporting-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reporting.createFindingsReport(request)`

- **OnSuccess**: <code>[CreateFindingsReportResponse](src/models/create-findings-report-response.ts)</code>
- **OnError**: throws <code>[Reporting.CreateFindingsReportError](src/resources/reporting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reporting.createFindingsReport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateFindingsReportResponse, Reporting.CreateFindingsReportError&gt;</code>, with `result.value` of type <code>[CreateFindingsReportResponse](src/models/create-findings-report-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getFindingsReportStatus2(request?: Reporting.GetFindingsReportStatus2Request, options?: RequestOptions): ApiPromise&lt;GetFindingsReportStatusResponse, Reporting.GetFindingsReportStatus2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the status of a findings report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.reporting.getFindingsReportStatus2();
  // TODO: Handle 'response' of type GetFindingsReportStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type Reporting.GetFindingsReportStatus2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.reporting.getFindingsReportStatus2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetFindingsReportStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ReportingStatusGetRequest](src/models/reporting-status-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.reporting.getFindingsReportStatus2(request)`

- **OnSuccess**: <code>[GetFindingsReportStatusResponse](src/models/get-findings-report-status-response.ts)</code>
- **OnError**: throws <code>[Reporting.GetFindingsReportStatus2Error](src/resources/reporting.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.reporting.getFindingsReportStatus2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetFindingsReportStatusResponse, Reporting.GetFindingsReportStatus2Error&gt;</code>, with `result.value` of type <code>[GetFindingsReportStatusResponse](src/models/get-findings-report-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Sbomexport

> Source: [Sbomexport](src/resources/sbomexport.ts)

<details>
<summary><code>cancelSbomExport(request?: Sbomexport.CancelSbomExportRequest, options?: RequestOptions): ApiPromise&lt;CancelSbomExportResponse, Sbomexport.CancelSbomExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a software bill of materials (SBOM) report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sbomexport.cancelSbomExport();
  // TODO: Handle 'response' of type CancelSbomExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Sbomexport.CancelSbomExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sbomexport.cancelSbomExport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelSbomExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SbomexportCancelRequest](src/models/sbomexport-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sbomexport.cancelSbomExport(request)`

- **OnSuccess**: <code>[CancelSbomExportResponse](src/models/cancel-sbom-export-response.ts)</code>
- **OnError**: throws <code>[Sbomexport.CancelSbomExportError](src/resources/sbomexport.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sbomexport.cancelSbomExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelSbomExportResponse, Sbomexport.CancelSbomExportError&gt;</code>, with `result.value` of type <code>[CancelSbomExportResponse](src/models/cancel-sbom-export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createSbomExport(request?: Sbomexport.CreateSbomExportRequest, options?: RequestOptions): ApiPromise&lt;CreateSbomExportResponse, Sbomexport.CreateSbomExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a software bill of materials (SBOM) report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sbomexport.createSbomExport();
  // TODO: Handle 'response' of type CreateSbomExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Sbomexport.CreateSbomExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sbomexport.createSbomExport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateSbomExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SbomexportCreateRequest](src/models/sbomexport-create-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sbomexport.createSbomExport(request)`

- **OnSuccess**: <code>[CreateSbomExportResponse](src/models/create-sbom-export-response.ts)</code>
- **OnError**: throws <code>[Sbomexport.CreateSbomExportError](src/resources/sbomexport.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sbomexport.createSbomExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateSbomExportResponse, Sbomexport.CreateSbomExportError&gt;</code>, with `result.value` of type <code>[CreateSbomExportResponse](src/models/create-sbom-export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSbomExport(request?: Sbomexport.GetSbomExportRequest, options?: RequestOptions): ApiPromise&lt;GetSbomExportResponse, Sbomexport.GetSbomExportError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets details of a software bill of materials (SBOM) report.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.sbomexport.getSbomExport();
  // TODO: Handle 'response' of type GetSbomExportResponse
} catch (err) {
  // TODO: Handle 'err' of type Sbomexport.GetSbomExportError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.sbomexport.getSbomExport().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSbomExportResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[SbomexportGetRequest](src/models/sbomexport-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.sbomexport.getSbomExport(request)`

- **OnSuccess**: <code>[GetSbomExportResponse](src/models/get-sbom-export-response.ts)</code>
- **OnError**: throws <code>[Sbomexport.GetSbomExportError](src/resources/sbomexport.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.sbomexport.getSbomExport(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSbomExportResponse, Sbomexport.GetSbomExportError&gt;</code>, with `result.value` of type <code>[GetSbomExportResponse](src/models/get-sbom-export-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Scanning

> Source: [Scanning](src/resources/scanning.ts)

<details>
<summary><code>disable2(request?: Scanning.Disable2Request, options?: RequestOptions): ApiPromise&lt;DisableResponse, Scanning.Disable2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disables Amazon Inspector scans for one or more Amazon Web Services accounts. Disabling all scan types in an account disables the Amazon Inspector service.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scanning.disable2();
  // TODO: Handle 'response' of type DisableResponse
} catch (err) {
  // TODO: Handle 'err' of type Scanning.Disable2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scanning.disable2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DisableResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DisableRequest](src/models/disable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scanning.disable2(request)`

- **OnSuccess**: <code>[DisableResponse](src/models/disable-response.ts)</code>
- **OnError**: throws <code>[Scanning.Disable2Error](src/resources/scanning.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scanning.disable2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DisableResponse, Scanning.Disable2Error&gt;</code>, with `result.value` of type <code>[DisableResponse](src/models/disable-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>enable2(request?: Scanning.Enable2Request, options?: RequestOptions): ApiPromise&lt;EnableResponse, Scanning.Enable2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Enables Amazon Inspector scans for one or more Amazon Web Services accounts.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.scanning.enable2();
  // TODO: Handle 'response' of type EnableResponse
} catch (err) {
  // TODO: Handle 'err' of type Scanning.Enable2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.scanning.enable2().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type EnableResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[EnableRequest](src/models/enable-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.scanning.enable2(request)`

- **OnSuccess**: <code>[EnableResponse](src/models/enable-response.ts)</code>
- **OnError**: throws <code>[Scanning.Enable2Error](src/resources/scanning.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.scanning.enable2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;EnableResponse, Scanning.Enable2Error&gt;</code>, with `result.value` of type <code>[EnableResponse](src/models/enable-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## StatusApi

> Source: [StatusApi](src/resources/status-api.ts)

<details>
<summary><code>batchGetAccountStatus(request?: StatusApi.BatchGetAccountStatusRequest, options?: RequestOptions): ApiPromise&lt;BatchGetAccountStatusResponse, StatusApi.BatchGetAccountStatusError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the Amazon Inspector status of multiple Amazon Web Services accounts within your environment.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.statusApi.batchGetAccountStatus();
  // TODO: Handle 'response' of type BatchGetAccountStatusResponse
} catch (err) {
  // TODO: Handle 'err' of type StatusApi.BatchGetAccountStatusError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.statusApi.batchGetAccountStatus().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetAccountStatusResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[StatusBatchGetRequest](src/models/status-batch-get-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.statusApi.batchGetAccountStatus(request)`

- **OnSuccess**: <code>[BatchGetAccountStatusResponse](src/models/batch-get-account-status-response.ts)</code>
- **OnError**: throws <code>[StatusApi.BatchGetAccountStatusError](src/resources/status-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.statusApi.batchGetAccountStatus(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetAccountStatusResponse, StatusApi.BatchGetAccountStatusError&gt;</code>, with `result.value` of type <code>[BatchGetAccountStatusResponse](src/models/batch-get-account-status-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags attached to a given resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon resource number (ARN) of the resource to list tags of. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTagsForResourceInspector2TagsApi(request: Tags.ListTagsForResourceInspector2TagsApiRequest, options?: RequestOptions): ApiPromise&lt;undefined, Tags.ListTagsForResourceInspector2TagsApiError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all tags associated with an assessment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.listTagsForResourceInspector2TagsApi({
    xAmzTarget: XAmzTargetInspector2TagsApi.InspectorServiceListTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceInspector2TagsApiError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .listTagsForResourceInspector2TagsApi({
    xAmzTarget: XAmzTargetInspector2TagsApi.InspectorServiceListTagsForResource,
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetInspector2TagsApi](src/models/xamz-target-inspector2-tags-api.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResourceInspector2TagsApi(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceInspector2TagsApiError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResourceInspector2TagsApi(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.ListTagsForResourceInspector2TagsApiError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>setTagsForResource(request: Tags.SetTagsForResourceRequestParams, options?: RequestOptions): ApiPromise&lt;undefined, Tags.SetTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets tags (key and value pairs) to the assessment template that is specified by the ARN of the assessment template.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  await client.tags.setTagsForResource({
    xAmzTarget: XAmzTargetSetTagsForResource.InspectorServiceSetTagsForResource,
  });
} catch (err) {
  // TODO: Handle 'err' of type Tags.SetTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .setTagsForResource({ xAmzTarget: XAmzTargetSetTagsForResource.InspectorServiceSetTagsForResource })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: The call succeeded and resolves to no body
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>xAmzTarget</code> | <code>[XAmzTargetSetTagsForResource](src/models/xamz-target-set-tags-for-resource.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.setTagsForResource(request)`

- **OnSuccess**: <code>undefined</code>
- **OnError**: throws <code>[Tags.SetTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.setTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;undefined, Tags.SetTagsForResourceError&gt;</code>, with `result.value` of type <code>undefined</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) of the resource to apply a tag to. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes tags from a resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The Amazon Resource Name (ARN) for the resource to remove tags from. |
| <code>tagKeys</code> | <code>string[]</code> | The tag keys to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## UsageApi

> Source: [UsageApi](src/resources/usage-api.ts)

<details>
<summary><code>listUsageTotals(request?: UsageApi.ListUsageTotalsRequest, options?: RequestOptions): ApiPromise&lt;ListUsageTotalsResponse, UsageApi.ListUsageTotalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the Amazon Inspector usage totals over the last 30 days.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.usageApi.listUsageTotals();
  // TODO: Handle 'response' of type ListUsageTotalsResponse
} catch (err) {
  // TODO: Handle 'err' of type UsageApi.ListUsageTotalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.usageApi.listUsageTotals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListUsageTotalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[UsageListRequest](src/models/usage-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.usageApi.listUsageTotals(request)`

- **OnSuccess**: <code>[ListUsageTotalsResponse](src/models/list-usage-totals-response.ts)</code>
- **OnError**: throws <code>[UsageApi.ListUsageTotalsError](src/resources/usage-api.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.usageApi.listUsageTotals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListUsageTotalsResponse, UsageApi.ListUsageTotalsError&gt;</code>, with `result.value` of type <code>[ListUsageTotalsResponse](src/models/list-usage-totals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Vulnerabilities

> Source: [Vulnerabilities](src/resources/vulnerabilities.ts)

<details>
<summary><code>searchVulnerabilities(request?: Vulnerabilities.SearchVulnerabilitiesRequest, options?: RequestOptions): ApiPromise&lt;SearchVulnerabilitiesResponse, Vulnerabilities.SearchVulnerabilitiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists Amazon Inspector coverage details for a specific vulnerability.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.vulnerabilities.searchVulnerabilities();
  // TODO: Handle 'response' of type SearchVulnerabilitiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Vulnerabilities.SearchVulnerabilitiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.vulnerabilities.searchVulnerabilities().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type SearchVulnerabilitiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[VulnerabilitiesSearchRequest](src/models/vulnerabilities-search-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.vulnerabilities.searchVulnerabilities(request)`

- **OnSuccess**: <code>[SearchVulnerabilitiesResponse](src/models/search-vulnerabilities-response.ts)</code>
- **OnError**: throws <code>[Vulnerabilities.SearchVulnerabilitiesError](src/resources/vulnerabilities.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.vulnerabilities.searchVulnerabilities(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;SearchVulnerabilitiesResponse, Vulnerabilities.SearchVulnerabilitiesError&gt;</code>, with `result.value` of type <code>[SearchVulnerabilitiesResponse](src/models/search-vulnerabilities-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonInspectorError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

