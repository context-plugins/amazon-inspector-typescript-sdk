import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { resourceDetailsSchema, type ResourceDetails } from "./resource-details.js";

export type Resource = {
  /** The type of resource. */
  type: string;
  /** The ID of the resource. */
  id: string;
  /** The partition of the resource. */
  partition?: string;
  /** The Amazon Web Services Region the impacted resource is located in. */
  region?: string;
  /** The tags attached to the resource. */
  tags?: Record<string, string>;
  details?: ResourceDetails;
  /** The cloud provider of the resource. */
  provider?: string;
  /** The cloud provider account ID of the resource. */
  providerAccountId?: string;
  /** The cloud provider organization ID of the resource. */
  providerOrgId?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const resourceSchema: Schema<Resource> = s.object<Resource>(
  {
    type: s.string(),
    id: s.string(),
    partition: s.optional(s.string()),
    region: s.optional(s.string()),
    tags: s.optional(s.record(s.string(), s.string())),
    details: s.optional(s.lazy(() => resourceDetailsSchema)),
    provider: s.optional(s.string()),
    providerAccountId: s.optional(s.string()),
    providerOrgId: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
