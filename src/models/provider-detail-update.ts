import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  azureProviderDetailUpdateSchema,
  type AzureProviderDetailUpdate,
} from "./azure-provider-detail-update.js";

/** Exactly one member is set. */
export type ProviderDetailUpdate = {
  azure?: AzureProviderDetailUpdate;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const providerDetailUpdateSchema: Schema<ProviderDetailUpdate> = s.object<ProviderDetailUpdate>(
  {
    azure: s.optional(s.lazy(() => azureProviderDetailUpdateSchema)),
  },
  { additionalProperties: s.json() },
);
