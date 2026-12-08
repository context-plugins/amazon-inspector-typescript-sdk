import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azureProviderDetailCreateSchema,
  type AzureProviderDetailCreate,
} from "./azure-provider-detail-create.js";

/** Exactly one member is set. */
export type ProviderDetailCreate = {
  azure?: AzureProviderDetailCreate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerDetailCreateSchema: Schema<ProviderDetailCreate> = s.object<ProviderDetailCreate>(
  {
    azure: s.optional(s.lazy(() => azureProviderDetailCreateSchema)),
  },
  { additionalProperties: s.json() },
);
