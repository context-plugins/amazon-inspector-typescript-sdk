<!-- Generated file — do not edit; regenerated with the SDK. -->

# Members — operations

Accessor: `client.members` · Source: `src/resources/members.ts` · 4 operations · Request and error types: namespace `Members`

**Type sources**: every type an operation names, with the file that declares it and the schema value exported beside it. Import every name from `amazon-inspector`; the `Source` path is where to **read** the shape, never what to import. `ApiError`, the runtime error family and the file vocabulary are excluded — see sdk-map.md.

### associateMember

- **Signature**: `associateMember(request?: Members.AssociateMemberRequest, options?: RequestOptions): ApiPromise<AssociateMemberResponse, Members.AssociateMemberError>`
- **Wire**: `POST /members/associate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `AssociateMemberResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Members.AssociateMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"serviceQuotaExceededException"` [402] `ServiceQuotaExceededException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.AssociateMemberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembersAssociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembersAssociateRequest` | `membersAssociateRequestSchema` | `src/models/members-associate-request.ts` |
| `AssociateMemberResponse` | `associateMemberResponseSchema` | `src/models/associate-member-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ServiceQuotaExceededException` | `serviceQuotaExceededExceptionSchema` | `src/models/service-quota-exceeded-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### disassociateMember

- **Signature**: `disassociateMember(request?: Members.DisassociateMemberRequest, options?: RequestOptions): ApiPromise<DisassociateMemberResponse, Members.DisassociateMemberError>`
- **Wire**: `POST /members/disassociate`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `DisassociateMemberResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Members.DisassociateMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.DisassociateMemberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembersDisassociateRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembersDisassociateRequest` | `membersDisassociateRequestSchema` | `src/models/members-disassociate-request.ts` |
| `DisassociateMemberResponse` | `disassociateMemberResponseSchema` | `src/models/disassociate-member-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### getMember

- **Signature**: `getMember(request?: Members.GetMemberRequest, options?: RequestOptions): ApiPromise<GetMemberResponse, Members.GetMemberError>`
- **Wire**: `POST /members/get`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `GetMemberResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Members.GetMemberError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"resourceNotFoundException"` [404] `ResourceNotFoundException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.GetMemberRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembersGetRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembersGetRequest` | `membersGetRequestSchema` | `src/models/members-get-request.ts` |
| `GetMemberResponse` | `getMemberResponseSchema` | `src/models/get-member-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ResourceNotFoundException` | `resourceNotFoundExceptionSchema` | `src/models/resource-not-found-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

### listMembers

- **Signature**: `listMembers(request?: Members.ListMembersRequest, options?: RequestOptions): ApiPromise<ListMembersResponse, Members.ListMembersError>`
- **Wire**: `POST /members/list`
- **Auth**: `sigv4`
- **Request body**: `application/json` — the `body` field. **Optional**: omit it and the request carries no body and no `Content-Type` header at all
- **SDK-sent**: `header Idempotency-Key` (minted per call)
- **Returns**: `ListMembersResponse`
- **Error**: `AmazonInspectorError` with `kind: "api"`, an instance of `Members.ListMembersError` — **typed arms**, narrowed on `err.payload.kind`
- **Error arms**: `"accessDeniedException"` [403] `AccessDeniedException` · `"internalServerException"` [500] `InternalServerException` · `"throttlingException"` [429] `ThrottlingException` · `"validationException"` [400] `ValidationException` · `"undeclared"` [any other] `rawBody: ArrayBuffer`

**Fields** — `Members.ListMembersRequest` (1):

| Field | Channel | Type | Req |
| --- | --- | --- | --- |
| `body` | `body` | `MembersListRequest` | no |

| Type | Schema value | Source |
| --- | --- | --- |
| `MembersListRequest` | `membersListRequestSchema` | `src/models/members-list-request.ts` |
| `ListMembersResponse` | `listMembersResponseSchema` | `src/models/list-members-response.ts` |
| `AccessDeniedException` | `accessDeniedExceptionSchema` | `src/models/access-denied-exception.ts` |
| `InternalServerException` | `internalServerExceptionSchema` | `src/models/internal-server-exception.ts` |
| `ThrottlingException` | `throttlingExceptionSchema` | `src/models/throttling-exception.ts` |
| `ValidationException` | `validationExceptionSchema` | `src/models/validation-exception.ts` |

